"""Import saved WeChat article HTML or public article URLs as new Hugo drafts."""

import argparse
from datetime import datetime
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.request import urlopen
from bs4 import BeautifulSoup, NavigableString, Comment

POSTS = Path(__file__).resolve().parents[1] / "content/posts"
PUBLIC = re.compile(r"https://mp\.weixin\.qq\.com/s/[\w-]+")


def md(x):
    if isinstance(x, str):
        return (
            x.replace("\xa0", " ")
            .replace("\u200b", "")
            .replace("<", "&lt;")
            .replace("{{", "&#123;&#123;")
        )
    tag, val, *kids = x
    if tag == "formula":
        return (
            "$" + val.strip() + "$"
            if kids[0] == "span"
            else "\n\n$$\n" + val.strip() + "\n$$\n\n"
        )
    if tag == "img":
        if not val or not re.fullmatch(
            r"https://mmbiz[.]qpic[.]cn/[a-zA-Z0-9_./?&=%#-]+", val
        ):
            return ""
        return '\n\n{{< wx-image "' + val + '" "' + str(kids[0]) + '" >}}\n\n'
    if tag in ("ol", "ul"):
        lines = []
        for i, c in enumerate(kids):
            t = md(c).strip()
            if not t:
                continue
            mark = str(i + 1) + ". " if tag == "ol" else "- "
            lines.append(mark + t.replace("\n", "\n" + " " * len(mark)))
        return "\n\n" + "\n".join(lines) + "\n\n"
    s = "".join(map(md, kids))
    if tag == "br":
        return "\n"
    if tag == "hr":
        return "\n\n---\n\n"
    if not s.strip():
        return ""
    if tag == "strong":
        return "**" + s.strip() + "**"
    if tag in ("em", "figcaption"):
        return "*" + s.strip() + "*"
    if tag == "blockquote":
        return "\n\n> " + s.strip().replace("\n", "\n> ") + "\n\n"
    if tag == "a" and (val or "").startswith("https://"):
        return "[" + s + "](" + val + ")"
    if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
        return "\n\n## " + s.strip() + "\n\n"
    if tag == "pre":
        return "\n\n~~~\n" + s + "\n~~~\n\n"
    if tag == "code":
        return chr(96) + s + chr(96)
    if tag in ("p", "section", "div", "figure"):
        s = s.strip()
        if re.match(r"^SQL[：:]\s*(SELECT|INSERT)", s):
            s = "~~~sql\n" + re.sub("^SQL[：:] *", "", s).replace("&lt;", "<") + "\n~~~"
        return "\n\n" + s + "\n\n"
    return s


def import_article(source):
    match = PUBLIC.fullmatch(source)
    if match:
        url = source
        with urlopen(source, timeout=15) as response:
            html = response.read(12_000_000).decode("utf-8")
    else:
        html = Path(source).read_text(encoding="utf-8-sig")
        url = ""
    soup = BeautifulSoup(html, "html.parser")
    if not url:
        link = soup.select_one('meta[property="og:url"]')
        found = PUBLIC.match(link.get("content", "")) if link else None
        if not found:
            found = re.search(
                r"saved from url=\(\d+\)(https://mp\.weixin\.qq\.com/s/[\w-]+)",
                html[:1000],
            )
            if found:
                url = found[1]
        else:
            url = found[0]
    root = soup.select_one("#js_content")

    def text(selector):
        node = soup.select_one(selector)
        return node.get_text(" ", strip=True) if node else ""

    if not root or text("#js_name") != "dyh的小站" or not url:
        raise ValueError("需要 dyh的小站的完整文章页面与公开原文链接")
    if any(url in p.read_text(encoding="utf-8") for p in POSTS.glob("*.md")):
        print("已收录", url)
        return
    title = text("#activity-name")
    raw = text("#publish_time")
    for fmt in ("%Y年%m月%d日 %H:%M", "%Y-%m-%d %H:%M", "%Y-%m-%d", "%Y年%m月%d日"):
        try:
            date = datetime.strptime(raw, fmt)
            break
        except ValueError:
            continue
    else:
        raise ValueError("没有完整的发布日期，请使用浏览器保存后的 HTML")
    image_index = 0

    def tree(node):
        nonlocal image_index
        if isinstance(node, Comment):
            return ""
        if isinstance(node, NavigableString):
            return str(node)
        if node.name in ("script", "style", "noscript", "iframe"):
            return ""
        formula = node.get("data-formula") or node.get("data-latex")
        if formula:
            return ["formula", formula, node.name]
        if node.name == "img":
            image_index += 1
            return ["img", node.get("data-src") or node.get("src"), image_index]
        return [node.name, node.get("href"), *(tree(c) for c in node.children)]

    body = re.sub(r"\n{3,}", "\n\n", md(tree(root))).strip()
    body = re.sub(r"\n([=+])\n", r" \1 ", body)
    if not body or not title or re.search(r'{{[<%](?! wx-image ")', body):
        raise ValueError("正文为空或含有未识别的模板标记")
    intro = soup.select_one('meta[property="og:description"]')
    summary = (intro.get("content", "") if intro else "") or root.get_text(
        " ", strip=True
    )[:75]
    meta = dict(
        title=title,
        date=date.isoformat() + "+08:00",
        topic="随笔",
        description=summary,
        source=url,
        draft=True,
    )
    if text("#js_author_name"):
        meta["byline"] = text("#js_author_name")
    target = POSTS / (
        "wechat-"
        + date.strftime("%Y%m%d")
        + "-"
        + sha256(url.encode()).hexdigest()[:8]
        + ".md"
    )
    with target.open("x", encoding="utf-8") as out:
        out.write("---\n")
        for key, value in meta.items():
            out.write(key + ": " + json.dumps(value, ensure_ascii=False) + "\n")
        out.write("---\n\n" + body + "\n")
    print(title, target.name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "inputs", nargs="+", help="公开链接、保存的文章 HTML 文件或目录"
    )
    errors = 0
    for item in parser.parse_args().inputs:
        items = (
            sorted(Path(item).glob("*.htm*"))
            if not item.startswith("https://") and Path(item).is_dir()
            else [item]
        )
        for source in items:
            try:
                import_article(str(source))
            except (ValueError, OSError) as exc:
                errors += 1
                print(source, exc)
    raise SystemExit(int(errors > 0))

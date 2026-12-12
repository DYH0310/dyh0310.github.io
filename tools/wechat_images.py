"""Cache public article illustrations locally. Run with Python 3.9+."""

import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen, Request
from urllib.error import URLError

ROOT = Path(__file__).resolve().parents[1]
IMAGE = re.compile(r'{{< wx-image "(https://mmbiz\.qpic\.cn/[^"\s]+)" "(\d+)" >}}')
LIMIT = 16 * 1024 * 1024


def image_type(data):
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if data[:3] == b"\xff\xd8\xff":
        return "jpg"
    if data.startswith(b"GIF8"):
        return "gif"
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        return "webp"
    raise ValueError("未返回可识别的图片")


def cache_image(item):
    slug, url, number = item
    folder = ROOT / "static/wechat" / slug
    if any(folder.glob(number + ".*")):
        return True
    try:
        request = Request(url, headers={"Accept": "image/webp,image/png,image/jpeg,image/gif"})
        with urlopen(request, timeout=8) as reply:
            data = reply.read(LIMIT + 1)
        if len(data) > LIMIT:
            raise ValueError("单张图片超过 16 MiB")
        target = folder / (number + "." + image_type(data))
        folder.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        return True
    except (ValueError, OSError, URLError) as exc:
        print(f"{slug} 图 {number} 保留原图链接 ({exc})")
        return False


def main():
    jobs = [(post.stem, url, number)
            for post in (ROOT / "content/posts").glob("*.md")
            for url, number in IMAGE.findall(post.read_text(encoding="utf-8"))]
    with ThreadPoolExecutor(max_workers=6) as pool:
        print(f"Cached {sum(pool.map(cache_image, jobs))}/{len(jobs)} article illustrations.")


if __name__ == "__main__":
    main()

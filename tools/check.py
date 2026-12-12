"""Validate the production build using only the Python standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree as ET

PUBLIC = Path(__file__).resolve().parents[1] / "public"
SITE = "https://dyh0310.github.io/"
errors = []
experiments = set()
lab_links = set()


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.file = file
        self.url = urljoin(SITE, file.relative_to(PUBLIC).as_posix())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        lab = attrs.get("id", "")
        if lab.startswith("lab-"):
            key = (self.file, lab)
            if key in experiments:
                errors.append(f"Duplicate experiment in {self.file}: {lab}")
            experiments.add(key)
        dest = attrs.get("href") or attrs.get("src")
        if tag == "meta" and attrs.get("http-equiv") == "refresh":
            dest = attrs["content"].split("url=")[-1]
        if not dest or dest.startswith("#"):
            return
        url = urlsplit(urljoin(self.url, dest))
        if url.netloc != urlsplit(SITE).netloc:
            if (tag == "img" and url.scheme == "https" and url.netloc == "mmbiz.qpic.cn"
                    and attrs.get("referrerpolicy") == "no-referrer"):
                return
            if tag in ("img", "script") or attrs.get("rel") == "stylesheet":
                errors.append(f"Remote asset in {self.file}: {dest}")
            return
        file = PUBLIC / unquote(url.path).lstrip("/")
        if file.is_dir():
            file /= "index.html"
        if url.fragment.startswith("lab-"):
            lab_links.add((file, url.fragment))
        if not file.is_file():
            errors.append(f"Missing resource in {self.file}: {dest}")


for page in PUBLIC.rglob("*.html"):
    Page(page).feed(page.read_text(encoding="utf-8"))
for required in ("index.html", "posts/index.html", "about/index.html", "404.html"):
    if not (PUBLIC / required).is_file():
        errors.append("Missing page: " + required)
feed = ET.parse(PUBLIC / "index.xml")
links = [item.text for item in feed.findall("channel/item/link")]
posts = {urljoin(SITE, file.parent.relative_to(PUBLIC).as_posix() + "/")
         for file in (PUBLIC / "posts").glob("*/index.html")}
if not posts or set(links) != posts or len(links) != len(posts):
    errors.append("RSS and article list differ")
ET.parse(PUBLIC / "sitemap.xml")
for file, lab in lab_links - experiments:
    errors.append(f"Missing experiment in {file}: {lab}")
for file, lab in experiments - lab_links:
    errors.append(f"No link to experiment in {file}: {lab}")
if errors:
    raise SystemExit("\n".join(errors))
print(f"Checked {len(posts)} posts, {len(experiments)} experiments, RSS, sitemap, internal URLs and assets.")

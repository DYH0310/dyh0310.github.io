"""Build a portable preview whose internal links work over file://."""
import os
import re
import subprocess
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "preview"
CACHE = ROOT / ".cache"
CACHE.mkdir(exist_ok=True)
subprocess.run(["hugo", "--cacheDir", str(CACHE), "--destination", str(OUTPUT),
                "--cleanDestinationDir", "--panicOnWarning"], cwd=ROOT, check=True)


def relative_link(match):
    prefix, url = match.groups()
    parts = urlsplit(url)
    if parts.netloc:
        return match.group()
    target = OUTPUT / parts.path.lstrip("/")
    if parts.path.endswith("/"):
        target /= "index.html"
    if not target.is_file() or not target.resolve().is_relative_to(OUTPUT):
        raise ValueError(f"Broken link in {page.name}: {url}")
    local = Path(os.path.relpath(target, page.parent)).as_posix()
    return prefix + local + ("#" + parts.fragment if parts.fragment else "")


for page in OUTPUT.rglob("*.html"):
    html = page.read_text(encoding="utf-8")
    html = re.sub(r'((?:href|src)=")(/[^"]*)', relative_link, html)
    html = re.sub(r'(0; url=)https://dyh0310\.github\.io(/[^"]*)', relative_link, html)
    page.write_text(html, encoding="utf-8")
print(OUTPUT / "index.html")

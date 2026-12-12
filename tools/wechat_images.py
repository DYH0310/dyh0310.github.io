"""Cache public article illustrations locally. Run with Python 3.9+."""

import re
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


def main():
    for post in sorted((ROOT / "content/posts").glob("*.md")):
        folder = ROOT / "static/wechat" / post.stem
        for url, number in IMAGE.findall(post.read_text(encoding="utf-8")):
            if any(folder.glob(number + ".*")):
                continue
            try:
                with urlopen(
                    Request(
                        url,
                        headers={"Accept": "image/webp,image/png,image/jpeg,image/gif"},
                    ),
                    timeout=12,
                ) as reply:
                    data = reply.read(LIMIT + 1)
                if len(data) > LIMIT:
                    raise ValueError("单张图片超过 16 MiB")
                target = folder / (number + "." + image_type(data))
                folder.mkdir(parents=True, exist_ok=True)
                target.write_bytes(data)
                print(target.relative_to(ROOT))
            except (ValueError, OSError, URLError) as exc:
                print(f"{post.stem} 图 {number} 保留原图链接 ({exc})")


if __name__ == "__main__":
    main()

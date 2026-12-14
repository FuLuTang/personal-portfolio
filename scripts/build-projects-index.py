"""Writes content/projects/index.json:

    {
      "projects": ["bridge", "db", ...],          # folders that have an en.md
      "sizes": {"bridge": {"bridge_chat.webp": [1600, 900], ...}, ...}
    }

GitHub Pages can't list folders, so the home page reads "projects" to know which
projects exist. "sizes" gives the pixel size of every image in a project folder,
so the pages can put width/height on each <img> and the browser reserves the
space before a large image or GIF has loaded (no layout jump).

The "Update project index" workflow runs it on every push to main; run it by hand
after adding images if you want the local copy up to date
(a local `python -m http.server` finds new folders without it).

No dependencies: the sizes are read from the file headers (PNG, JPEG, GIF, WebP, SVG).
"""
import json
import pathlib
import re
import struct

IMAGE_EXT = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}


def _jpeg(data):
    i = 2
    while i + 9 < len(data):
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xD8, 0x01) or 0xD0 <= marker <= 0xD7 or marker == 0xFF:
            i += 1 if marker == 0xFF else 2
            continue
        length = struct.unpack(">H", data[i + 2:i + 4])[0]
        # SOF0..SOF15, except DHT (C4), JPG (C8) and DAC (CC)
        if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
            h, w = struct.unpack(">HH", data[i + 5:i + 9])
            return w, h
        i += 2 + length
    return None


def _webp(data):
    chunk = data[12:16]
    if chunk == b"VP8 ":
        w, h = struct.unpack("<HH", data[26:30])
        return w & 0x3FFF, h & 0x3FFF
    if chunk == b"VP8L":
        b = data[21:25]
        w = 1 + (((b[1] & 0x3F) << 8) | b[0])
        h = 1 + (((b[3] & 0x0F) << 10) | (b[2] << 2) | ((b[1] & 0xC0) >> 6))
        return w, h
    if chunk == b"VP8X":
        w = 1 + int.from_bytes(data[24:27], "little")
        h = 1 + int.from_bytes(data[27:30], "little")
        return w, h
    return None


def _svg(data):
    head = data[:4096].decode("utf-8", "ignore")
    tag = re.search(r"<svg\b[^>]*>", head, re.S)
    if not tag:
        return None
    tag = tag.group(0)

    def attr(name):
        m = re.search(r'\s%s\s*=\s*["\']\s*([\d.]+)\s*(px)?\s*["\']' % name, tag)
        return float(m.group(1)) if m else None

    w, h = attr("width"), attr("height")
    if not (w and h):
        box = re.search(r'viewBox\s*=\s*["\']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)', tag)
        if not box:
            return None
        w, h = float(box.group(1)), float(box.group(2))
    return round(w), round(h)


def image_size(path):
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return struct.unpack("<HH", data[6:10])
    if data[:2] == b"\xff\xd8":
        return _jpeg(data)
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return _webp(data)
    if path.suffix.lower() == ".svg":
        return _svg(data)
    return None


root = pathlib.Path(__file__).resolve().parent.parent / "content" / "projects"
slugs = sorted(p.name for p in root.iterdir() if (p / "en.md").is_file())
sizes = {}
for slug in slugs:
    found = {}
    for f in sorted((root / slug).rglob("*")):
        if f.is_file() and f.suffix.lower() in IMAGE_EXT:
            size = image_size(f)
            if size and all(size):
                found[f.relative_to(root / slug).as_posix()] = [int(size[0]), int(size[1])]
            else:
                print(f"warning: no size for {f}")
    if found:
        sizes[slug] = found

out = {"projects": slugs, "sizes": sizes}
(root / "index.json").write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"{len(slugs)} projects, {sum(len(v) for v in sizes.values())} image sizes -> {root / 'index.json'}")

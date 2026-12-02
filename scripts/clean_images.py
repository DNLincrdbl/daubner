"""A termékfotók halvány fehér „páráját” és a teljesen fehér hátterét átlátszóvá teszi.
Futtatás: python3 scripts/clean_images.py  (a projekt gyökeréből, az extract.py után)"""
import json
from collections import deque
from PIL import Image

d = json.load(open("src/data/catalog.json"))
imgs = {"/img/bejgli1-0.png", "/img/bejgli1a-0.png", "/img/diopures-bejgli-0.png"}
for c in d["categories"]:
    for i in c["items"]:
        imgs |= {i[k] for k in ("image", "sliceImage") if i.get(k)}
for p in d["products"].values():
    imgs |= {p[k] for k in ("image", "sliceImage") if p.get(k)}

for s in sorted(imgs):
    path = "public" + s
    im = Image.open(path).convert("RGBA")
    w, h = im.size
    px = im.load()
    n = 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if 0 < a < 45 and min(r, g, b) > 232:
                px[x, y] = (r, g, b, 0)
                n += 1
    border = [px[x, 2] for x in range(0, w, 5)] + [px[2, y] for y in range(0, h, 5)]
    if sum(1 for p in border if p[3] > 200) / len(border) > 0.8:
        q = deque([(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)])
        seen = set()
        while q:
            x, y = q.popleft()
            if (x, y) in seen or not (0 <= x < w and 0 <= y < h):
                continue
            seen.add((x, y))
            r, g, b, a = px[x, y]
            if a > 0 and min(r, g, b) > 240:
                px[x, y] = (r, g, b, 0)
                n += 1
                q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
    if n:
        im.save(path, optimize=True)

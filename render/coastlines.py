"""Turn Natural Earth land polygons into a black/white map: python3 -I coastlines.py land.geojson data/land.pgm"""
import json, sys
from PIL import Image, ImageDraw
W, H = 4096, 2048
im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im)
px = lambda ring: [((x + 180) / 360 * W, (90 - y) / 180 * H) for x, y, *_ in ring]
for f in json.load(open(sys.argv[1]))["features"]:
    g = f["geometry"]
    for poly in ([g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]):
        d.polygon(px(poly[0]), fill=255)
        for hole in poly[1:]: d.polygon(px(hole), fill=0)
im.save(sys.argv[2])

"""Render public/og-image.png (1200x630) in the site's colors and fonts."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
nm = "node_modules/@fontsource"
syne = f"{nm}/syne/files/syne-latin-800-normal.woff"
dm = "node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2"
mono = f"{nm}/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff"
W, H = 2400, 1260
bg = (13, 13, 18); amber = (242, 179, 61); fg = (240, 238, 234); muted = (150, 150, 162)
im = Image.new("RGB", (W, H), bg)
glow = Image.new("RGB", (W, H), bg); g = ImageDraw.Draw(glow)
g.ellipse((1500, -500, 2900, 900), fill=(60, 44, 16)); glow = glow.filter(ImageFilter.GaussianBlur(220))
im = Image.blend(im, glow, 1.0); d = ImageDraw.Draw(im)
for x in range(0, W, 96): d.line([(x, 0), (x, H)], fill=(20, 20, 26), width=2)
for y in range(0, H, 96): d.line([(0, y), (W, y)], fill=(20, 20, 26), width=2)
f_mono = ImageFont.truetype(mono, 34); f_big = ImageFont.truetype(syne, 150); f_sub = ImageFont.truetype(mono, 40)
d.text((140, 170), "OMAR THOMPSON · LEAD SOFTWARE ENGINEER, CALLQ", font=f_mono, fill=amber)
y = 290
for line, col in [("I build the systems", fg), ("that run", amber), ("the business.", fg)]:
    d.text((132, y), line, font=f_big, fill=col); y += 175
d.text((140, 1060), "Qortex CX · Twilio · ElevenLabs · React · Node.js · PostgreSQL", font=f_sub, fill=muted)
im.resize((1200, 630), Image.LANCZOS).save("public/og-image.png")
print("ok")

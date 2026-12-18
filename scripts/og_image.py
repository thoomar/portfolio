"""Render public/og-image.png (1200x630) in the site's colors and fonts."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
geist = "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2"
mono = "node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2"
W, H = 2400, 1260
bg = (17, 21, 32); amber = (90, 169, 245); fg = (240, 243, 248); muted = (150, 160, 180)
im = Image.new("RGB", (W, H), bg)
glow = Image.new("RGB", (W, H), bg); g = ImageDraw.Draw(glow)
g.ellipse((1500, -500, 2900, 900), fill=(24, 52, 92)); glow = glow.filter(ImageFilter.GaussianBlur(220))
im = Image.blend(im, glow, 1.0); d = ImageDraw.Draw(im)
for x in range(0, W, 96): d.line([(x, 0), (x, H)], fill=(24, 29, 42), width=2)
for y in range(0, H, 96): d.line([(0, y), (W, y)], fill=(24, 29, 42), width=2)
f_mono = ImageFont.truetype(mono, 34); f_big = ImageFont.truetype(geist, 168); f_big.set_variation_by_axes([650]); f_sub = ImageFont.truetype(mono, 40)
d.text((140, 170), "OMAR THOMPSON · LEAD SOFTWARE ENGINEER, CALLQ", font=f_mono, fill=amber)
y = 290
for line, col in [("I build the systems", fg), ("that run", amber), ("the business.", fg)]:
    d.text((132, y), line, font=f_big, fill=col); y += 178
d.text((140, 1060), "Qortex CX · Twilio · ElevenLabs · React · Node.js · PostgreSQL", font=f_sub, fill=muted)
im.resize((1200, 630), Image.LANCZOS).save("public/og-image.png")
print("ok")

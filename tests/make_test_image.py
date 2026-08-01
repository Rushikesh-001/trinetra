"""Generate a clearer test image of a cup for the E2E test (higher contrast)."""
from PIL import Image, ImageDraw, ImageFilter

img = Image.new("RGB", (640, 640), (210, 220, 235))
d = ImageDraw.Draw(img)
# background wall gradient-ish
d.rectangle([0, 0, 640, 380], fill=(190, 200, 215))
# table
d.rectangle([0, 400, 640, 640], fill=(130, 105, 80))
# saucer
d.ellipse([180, 415, 460, 470], fill=(250, 250, 252), outline=(140, 140, 150), width=5)
# cup body — strong white
d.rounded_rectangle([220, 180, 420, 430], radius=22, fill=(255, 255, 255), outline=(70, 70, 80), width=6)
# rim
d.ellipse([215, 160, 425, 215], fill=(255, 255, 255), outline=(70, 70, 80), width=6)
# coffee
d.ellipse([235, 178, 405, 205], fill=(80, 55, 35))
# handle
d.arc([400, 240, 520, 430], start=295, end=65, fill=(90, 90, 100), width=24)
# shadow under cup
shadow = Image.new("RGBA", (640, 640), (0, 0, 0, 0))
sd = ImageDraw.Draw(shadow)
sd.ellipse([200, 470, 440, 500], fill=(0, 0, 0, 70))
img = Image.alpha_composite(img.convert("RGBA"), shadow).convert("RGB")
img.save(r"C:\Users\Rushikesh\trinetra\tests\cup.jpg", quality=95)
print("cup.jpg created (clearer)")

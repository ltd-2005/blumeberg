# Bakes the home page backdrop: the shop-floor photo with the blur and muted colour the CSS used to apply live
# (filter: blur(10px) saturate(.7) on a box about 1970 px wide), saved small, because the browser only has to stretch it.
#   python3 tools/bake-hero-bg.py   ->  public/images/hero-bg-soft.webp (about 4.5 KB)
from PIL import Image, ImageFilter, ImageEnhance
src = 'public/images/shop-floor-at-dusk-counter-and-glass-cabinets-1280.webp'
im = Image.open(src).convert('RGB')
big = im.resize((1280, round(im.size[1] * 1280 / im.size[0])), Image.LANCZOS)
big = big.filter(ImageFilter.GaussianBlur(10 * 1280 / 1970))   # blur first at a large size, then shrink: no stair-steps
big = ImageEnhance.Color(big).enhance(.7)
w = 384; big.resize((w, round(big.size[1] * w / big.size[0])), Image.LANCZOS).save('public/images/hero-bg-soft.webp', quality=82, method=6)

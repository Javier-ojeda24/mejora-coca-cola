# Cut-out of vidrio237-555.jpg -> public/images/hm-bottle-vidrio.webp (local tooling only)
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

im = Image.open("vidrio237-555.jpg").convert("RGB")
a = np.asarray(im).astype(np.float32)
H, W, _ = a.shape
white = a.min(axis=2) >= 238
lab, n = ndi.label(white)
corner = lab[0, 0]
bg = lab == corner                      # background connected to corner
fg = ~bg
# keep the biggest foreground blob only (drops JPEG specks)
l2, n2 = ndi.label(fg)
sizes = ndi.sum(fg, l2, range(1, n2 + 1))
fg = l2 == (1 + int(np.argmax(sizes)))
fg = ndi.binary_fill_holes(fg)

# --- badge: red disc approx centre (651,348) r~62; find it by saturated orange-red outside the bottle label
yy, xx = np.mgrid[0:H, 0:W]
cx, cy, r = 651, 348, 66
disc = (xx - cx) ** 2 + (yy - cy) ** 2 <= r * r
# rows hidden by the badge: rebuild right edge by polynomial interpolation of the visible edge,
# and the edge shading by mirroring the same row's left edge (edge-aligned, not axis-aligned)
rowsb = np.where(disc.any(axis=1))[0]
y0, y1 = rowsb.min(), rowsb.max()
def edges(y, x_lo=380, x_hi=700):
    xs = np.where(fg[y, x_lo:x_hi])[0]
    return xs.min() + x_lo, xs.max() + x_lo
ys_ok = [y for y in list(range(y0 - 60, y0)) + list(range(y1 + 1, y1 + 60))]
xr_ok = [edges(y)[1] for y in ys_ok]
p = np.polyfit(ys_ok, xr_ok, 3)
fg2 = fg.copy()
rgb = a.copy()
RR = 65.0  # badge radius incl. antialias ring
for y in range(y0 - 4, y1 + 5):
    dy = y - cy
    if abs(dy) >= RR + 4:
        continue
    xl = edges(y, 380, 520)[0]
    xr = int(round(np.polyval(p, y)))
    for x in range(int(cx - RR) - 2, int(cx + RR) + 2):
        d = RR - np.hypot(x - cx, dy)          # >0 inside the badge
        if d <= 0:
            if x > xr and RR + 4 - np.hypot(x - cx, dy) > 0:
                fg2[y, x] = False               # antialias ring of the badge
            continue
        w = min(1.0, d / 5.0)                   # feather towards the untouched pixels
        if x <= xr:
            sx = xl + (xr - x)
            rgb[y, x] = a[y, x] * (1 - w) + a[y, sx] * w
            fg2[y, x] = True
        else:
            fg2[y, x] = False
# alpha: erode 1px to kill white fringe, then soften
core = ndi.binary_erosion(fg2, iterations=1)
alpha = Image.fromarray((core * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.9))
al = np.asarray(alpha).astype(np.float32) / 255
# decontaminate: for semi-transparent edge pixels, push colour away from white
edge = (al > 0) & (al < 1)
rgb_out = rgb.copy()
# replace edge colours by nearest fully-opaque interior colour
interior = al >= 0.999
idx = ndi.distance_transform_edt(~interior, return_distances=False, return_indices=True)
near = rgb[idx[0], idx[1]]
rgb_out[~interior] = near[~interior]
out = np.dstack([rgb_out, al * 255]).astype(np.uint8)
o = Image.fromarray(out, "RGBA")
bb = o.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
pad = 6
bb = (bb[0] - pad, bb[1] - pad, bb[2] + pad, bb[3] + pad)
o = o.crop(bb)
print("crop", o.size)
o.save("cut-raw.png")
# 1.5x lanczos + gentle unsharp (premultiplied to avoid dark halo)
s = 1.5
w, h = o.size
r8 = o.resize((round(w * s), round(h * s)), Image.LANCZOS)
rgb8 = r8.convert("RGB").filter(ImageFilter.UnsharpMask(radius=1.4, percent=60, threshold=2))
r8 = Image.merge("RGBA", (*rgb8.split(), r8.getchannel("A")))
r8.save("../../../public/images/hm-bottle-vidrio.webp", quality=92, method=6)
print("saved", r8.size)

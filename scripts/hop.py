"""Turns the one kangaroo picture into a hop: the picture is taken apart into body, legs and arm, every part gets joints,
and each frame poses them the way a real kangaroo moves. It lands with the feet in front, crouches, pushes off with the
legs stretched out behind, and folds them forward again in the air, while the tail swings against the legs.

usage: python3 scripts/hop.py <cut-out kangaroo with alpha, 960 x 960> <out.png>   (scripts/eggs.mjs calls it)
The frames stand side by side in the output. The feet stay planted when the ground passes by STRIDE in one hop, which is
1.858 times the height of a frame. src/components/rides.tsx sets its speed from that.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N, UP = 30, 2
CELL = (680, 500)                 # one frame, in picture units
HIP_X, GROUND = 312, 494          # where the hip and the ground are in a frame
STANCE = 0.28                     # part of the hop with the feet on the ground
TOE0, TOE1 = -140.0, 120.0        # toes from the hip, at landing and at push-off
STRIDE = (TOE1 - TOE0) / STANCE   # ground covered by one hop: the feet stay planted at this speed

HIP, KNEE, HOCK, TOE = map(np.array, ((487., 440.), (474., 516.), (528., 582.), (470., 686.)))
SHOULDER, NECK, EAR = np.array((362., 500.)), np.array((338., 445.)), np.array((288., 384.))
TAIL = [np.array(p) for p in ((556., 418.), (632., 448.), (704., 464.))]
LEG = [(420, 455), (424, 430), (436, 408), (456, 392), (480, 384), (503, 385), (522, 394), (535, 412), (540, 435), (538, 458), (530, 482), (523, 508), (526, 530), (537, 552), (549, 572), (552, 586), (545, 600), (520, 624), (502, 648), (494, 668), (484, 684), (472, 689), (460, 680), (453, 660), (454, 642), (463, 622), (478, 603), (496, 589), (498, 580), (486, 562), (466, 542), (448, 522), (432, 498), (422, 476)]
ARM = [(344, 497), (350, 488), (362, 486), (374, 490), (380, 500), (379, 516), (370, 534), (363, 552), (369, 562), (368, 573), (358, 580), (346, 580), (334, 571), (329, 558), (332, 543), (340, 528), (345, 512)]

smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def turn(p, about, deg):
    r = np.deg2rad(deg); c, s = np.cos(r), np.sin(r); d = p - about
    return about + np.stack([d[..., 0] * c + d[..., 1] * s, -d[..., 0] * s + d[..., 1] * c], -1)   # counterclockwise on screen

def mask(size, poly, blur=1.2):
    m = Image.new("L", (size[0] * 4, size[1] * 4)); ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in poly], fill=255)
    return np.asarray(m.resize(size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))).astype(float) / 255

def parts(im):
    a = np.asarray(im).astype(float) / 255; rgb, al = a[..., :3], a[..., 3]; h, w = al.shape; yy, xx = np.mgrid[:h, :w]
    leg, arm = mask((w, h), LEG), mask((w, h), ARM)
    body = al * (1 - np.clip(mask((w, h), LEG, 3) * 2.2, 0, 1)) * (1 - np.clip(mask((w, h), ARM, 2) * 2, 0, 1))
    # What the leg and the arm covered: the belly line goes on under them, and the colour comes from around the hole.
    below = np.interp(xx[0], [340, 372, 455, 500, 523, 560], [512, 530, 530, 524, 508, 462])
    shape = (yy < below[None]) & (xx > 335) & (xx < 562) & (al > .5)
    body[(xx > 430) & (xx < 530) & (yy > below[None])] = 0
    col, wt = rgb * body[..., None], body.copy(); fill, got = np.zeros_like(rgb), np.zeros_like(al)
    for r in (3, 8, 18, 40, 80):
        b = lambda x: np.asarray(Image.fromarray((x * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
        d = b(wt); c = np.stack([b(col[..., i]) for i in range(3)], -1); ok = (d > .06) & (got == 0)
        fill[ok] = c[ok] / d[ok][:, None]; got[ok] = 1
    hole = shape & (body < .98)
    out = np.where(hole[..., None], rgb * body[..., None] + fill * (1 - body[..., None]), rgb)
    return (out, np.where(shape, 1, body)), (rgb, al * leg), (rgb, al * arm)

def points(rgb, al):
    h, w = al.shape; im = Image.fromarray((np.dstack([rgb * al[..., None], al]) * 255).clip(0, 255).astype("uint8"), "RGBA").resize((w * 3, h * 3), Image.BICUBIC)
    a = np.asarray(im).astype(float) / 255; y, x = np.nonzero(a[..., 3] > .02)
    return np.stack([(x + .5) / 3, (y + .5) / 3], -1), a[y, x]

def draw(canvas, pts, px):
    """Drops every point of a part on the canvas. There are about nine source points to a canvas pixel."""
    h, w = canvas.shape[:2]; f = pts * UP; ix, iy = np.floor(f[:, 0]).astype(int), np.floor(f[:, 1]).astype(int); ok = (ix >= 0) & (iy >= 0) & (ix < w) & (iy < h); k = iy[ok] * w + ix[ok]
    n = np.bincount(k, minlength=w * h).astype(float); s = np.stack([np.bincount(k, px[ok, i], w * h) for i in range(4)], -1)
    b = lambda x: (x + .5 * (np.roll(x, 1, 0) + np.roll(x, -1, 0) + np.roll(x, 1, 1) + np.roll(x, -1, 1))) / 3
    n, s = b(n.reshape(h, w)), b(s.reshape(h, w, 4)); layer = s / np.maximum(n, .6)[..., None] * np.clip(n / .6, 0, 1)[..., None]
    canvas[:] = layer + canvas * (1 - layer[..., 3:])

def curve(keys):
    """A smooth closed curve through (phase, value) keys."""
    p, v = np.array([k[0] for k in keys]), np.array([k[1] for k in keys], float); P = np.r_[p[-2:] - 1, p, p[:2] + 1]; V = np.r_[v[-2:], v, v[:2]]; m = np.gradient(V, P)
    def at(t):
        t %= 1; i = np.searchsorted(P, t, "right") - 1; h = P[i + 1] - P[i]; u = (t - P[i]) / h
        return (2 * u**3 - 3 * u**2 + 1) * V[i] + (u**3 - 2 * u**2 + u) * h * m[i] + (3 * u**2 - 2 * u**3) * V[i + 1] + (u**3 - u**2) * h * m[i + 1]
    return at

LAND, OFF, APEX = 200., 236., 306.       # hip above the ground
_a, _b = np.sqrt(APEX - OFF), np.sqrt(APEX - LAND); _k = ((_a + _b) / (1 - STANCE)) ** 2; _top = STANCE + _a / np.sqrt(_k)
def hip(t):
    t %= 1
    if t >= STANCE: return APEX - _k * (t - _top) ** 2
    u, v0, v1 = t / STANCE, -2 * _k * (1 - _top) * STANCE, 2 * _k * (_top - STANCE) * STANCE
    return (2 * u**3 - 3 * u**2 + 1) * LAND + (u**3 - 2 * u**2 + u) * v0 * .8 + (3 * u**2 - 2 * u**3) * OFF + (u**3 - u**2) * v1 * .8

pitch_foot = curve([(0, 24), (.07, 16), (.14, 30), (.21, 66), (.28, 108), (.38, 142), (.52, 112), (.68, 66), (.85, 34)])   # toe to hock, from the ground up
air_x, air_y = curve([(0, -31), (.14, 85), (.28, 82), (.4, 104), (.55, 78), (.7, 26), (.86, -22)]), curve([(0, 150), (.14, 110), (.28, 122), (.4, 96), (.55, 92), (.7, 112), (.86, 140)])
torso, tail = curve([(0, 7), (.14, -3), (.28, 13), (.5, 6), (.75, 1)]), curve([(0, 15), (.16, 2), (.32, -15), (.5, -9), (.78, 12)])
arm_, ear_ = curve([(0, -14), (.2, 14), (.5, 4), (.8, -10)]), curve([(0, 6), (.12, -14), (.3, 8), (.6, -4)])

def leg_pose(t):
    """Where knee and hock are from the hip, and how far thigh, shank and foot have turned from the picture."""
    f = np.deg2rad(pitch_foot(t)); up = 119.
    if t % 1 <= STANCE:
        u = (t % 1) / STANCE; toe = np.array([TOE0 + (TOE1 - TOE0) * u, hip(t) - 2]); hock = toe + up * np.array([np.cos(f), -np.sin(f)])
    else: hock = np.array([air_x(t), air_y(t)])
    l1, l2 = np.linalg.norm(KNEE - HIP), np.linalg.norm(HOCK - KNEE); d = np.linalg.norm(hock); r = np.clip(d, abs(l1 - l2) + 12, l1 + l2 - 1.5); hock = hock * r / d
    base = np.arctan2(hock[1], hock[0]); knee = l1 * np.array([np.cos(q := base + np.arccos((l1**2 + r**2 - l2**2) / (2 * l1 * r))), np.sin(q)])
    if t % 1 <= STANCE: f = np.arctan2(toe[1] - hock[1], hock[0] - toe[0])   # the toes stay where they are, also when the leg is at full stretch
    ang = lambda v: np.rad2deg(np.arctan2(-v[1], v[0])); foot = np.array([-np.cos(f), np.sin(f)])
    return knee, hock, ang(knee) - ang(KNEE - HIP), ang(hock - knee) - ang(HOCK - KNEE), ang(foot) - ang(TOE - HOCK)

near = lambda d: (d + 180) % 360 - 180
def pose_leg(p, t, shift=(0, 0)):
    knee, hock, a, b, c = leg_pose(t); b = a + near(b - a); c = b + near(c - b)
    # The change from one bone to the next is spread over the joint, across the line that halves its angle.
    along = lambda at, u, v, w: smooth(-w, w, (p - at) @ ((u + v) / np.linalg.norm(u + v)))
    unit = lambda v: v / np.linalg.norm(v); e1, e2, e3 = unit(KNEE - HIP), unit(HOCK - KNEE), unit(TOE - HOCK)
    w1, w2 = along(KNEE, e1, e2, 34), along(HOCK, e2, e3, 15)
    A, B, C = turn(p, HIP, a) - HIP, turn(p, KNEE, b) - KNEE + knee, turn(p, HOCK, c) - HOCK + hock
    q = A * (1 - w1)[:, None] + (B * (1 - w2)[:, None] + C * w2[:, None]) * w1[:, None]
    return q + (HIP_X + shift[0], GROUND - hip(t) + shift[1])

def pose_body(p, t):
    e = (1 - smooth(368, 392, p[:, 1])) * (p[:, 0] < 325); q = p + (turn(p, EAR, ear_(t)) - p) * e[:, None]
    n = 1 - smooth(300, 372, p[:, 0]); q = q + (turn(q, NECK, -.8 * torso(t) + 2) - q) * n[:, None]
    for i, (at, x) in reversed(list(enumerate(zip(TAIL, (560, 640, 710))))):
        k = smooth(x - 42, x + 42, p[:, 0]); q = q + (turn(q, at, tail(t - .05 * i) * (.8, .9, 1.1)[i]) - q) * k[:, None]
    return place(q, t)
def place(q, t): return turn(q, HIP, -torso(t)) - HIP + (HIP_X, GROUND - hip(t))
def pose_arm(p, t): return place(turn(p, SHOULDER, arm_(t)), t)

def main(src, out):
    body, leg, arm = (points(*x) for x in parts(Image.open(src).convert("RGBA"))); far = leg[1] * (.74, .62, .56, 1); w, h = CELL
    sheet = Image.new("RGBA", (w * N, h))
    for i in range(N):
        t = i / N; c = np.zeros((h * UP, w * UP, 4))
        draw(c, pose_leg(leg[0], t - .025, (-16, -7)), far); draw(c, pose_body(body[0], t), body[1]); draw(c, pose_leg(leg[0], t), leg[1]); draw(c, pose_arm(arm[0], t), arm[1])
        a = c[..., 3:]; im = Image.fromarray((np.dstack([c[..., :3] / np.maximum(a, 1e-4), a]).clip(0, 1) * 255).astype("uint8"), "RGBA")
        sheet.paste(im.resize((w, h), Image.LANCZOS), (w * i, 0))
    sheet.save(out); print(f"{N} frames of {w} x {h}, stride {STRIDE:.0f}")

if __name__ == "__main__": main(*sys.argv[1:3])

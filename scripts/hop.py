"""Turns one picture of an animal into a run. The picture is taken apart into body, legs and arm, every part gets joints,
and each frame poses them the way the real animal moves.

A kangaroo lands with its feet in front, crouches, pushes off with the legs stretched out behind, and folds them forward
again in the air, while the tail swings against the legs. A reindeer and a rabbit bound: they push off with the hind legs,
fly stretched out, land on the front legs and gather the hind legs under the body.

usage: python3 scripts/hop.py <kangaroo|reindeer|bunny> <cut-out with alpha, 960 x 960> <out.png>   (scripts/eggs.mjs calls it)
The frames stand side by side in the output. The feet stay planted when the ground passes by `stride` in one hop, which
the script prints as a share of the frame's height. src/components/rides.tsx sets its speed from that.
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

def parts(im, limbs, line, inside, clear):
    """The body without its limbs, then each limb. `line` is the lower edge of the body, which goes on under the limbs:
    what they covered above it inside `inside` gets the colour around the hole, and what is left below it goes."""
    a = np.asarray(im).astype(float) / 255; rgb, al = a[..., :3], a[..., 3]; h, w = al.shape; yy, xx = np.mgrid[:h, :w]; body = al.copy()
    for poly, blur, much in limbs: body *= 1 - np.clip(mask((w, h), poly, blur) * much, 0, 1)
    below = np.interp(xx[0], *zip(*line))[None]; shape = (yy < below) & (xx > inside[0]) & (xx < inside[1]) & (al > .5)
    body[(xx > clear[0]) & (xx < clear[1]) & (yy > below)] = 0
    wt = body * ((rgb[..., 2] < rgb[..., 0]) & (rgb[..., 0] - rgb[..., 1] < .42)); col = rgb * wt[..., None]   # fur only, no harness
    fill, got = np.zeros_like(rgb), np.zeros_like(al)
    for r in (3, 8, 18, 40, 80):
        b = lambda x: np.asarray(Image.fromarray((x * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
        d = b(wt); c = np.stack([b(col[..., i]) for i in range(3)], -1); ok = (d > .06) & (got == 0)
        fill[ok] = c[ok] / d[ok][:, None]; got[ok] = 1
    hole = shape & (body < .98); out = np.where(hole[..., None], rgb * body[..., None] + fill * (1 - body[..., None]), rgb)
    return [points(out, np.where(shape, 1, body))] + [points(rgb, al * mask((w, h), poly)) for poly, *_ in limbs]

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

def kangaroo(im):
    body, leg, arm = parts(im, [(LEG, 3, 2.2), (ARM, 2, 2)], [(340, 512), (372, 530), (455, 530), (500, 524), (523, 508), (560, 462)], (335, 562), (430, 530))
    far = leg[1] * FAR
    return CELL, STRIDE, lambda t: [(pose_leg(leg[0], t - .025, (-16, -7)), far), (pose_body(body[0], t), body[1]), (pose_leg(leg[0], t), leg[1]), (pose_arm(arm[0], t), arm[1])]

FAR = (.74, .62, .56, 1)          # the legs on the far side are in the shade
PUSH, FRONT, DUTY = 0., .5, .24   # when the hind and the front feet land, and how long they stay down

def bounder(limbs, line, inside, clear, front, hind, cell, at, height, reach, lift, pitch, lag, head, extra):
    """`front` and `hind` are (pivot, sole) in the picture, `at` puts the hind pivot in the frame, `height` is how far it is
    above the ground, `reach` how far the feet land ahead of their pivot. `head` and `extra` are (pivot, weight, angle)."""
    middle = (front[0] + hind[0]) / 2; ground = at[1] + height; rise = curve(lift); tilt = curve(pitch)
    move = lambda p, t: turn(p, middle, -tilt(t)) - hind[0] + (at[0], at[1] - rise(t))
    air = {"hind": [(.24, reach, None), (.35, 1.3 * reach, -46), (.5, 1.1 * reach, -66), (.66, .1 * reach, -48), (.82, -1.05 * reach, -30), (.93, -1.25 * reach, -12), (1., -reach, None)],
           "front": [(.74, reach, None), (.85, .95 * reach, -34), (1.02, -.1 * reach, -52), (1.2, -1.25 * reach, -58), (1.36, -1.4 * reach, -34), (1.5, -reach, None)]}
    def foot(which, t):
        """The sole, seen from the pivot, for a body that is at its place at time t."""
        pivot, land = (hind[0], PUSH) if which == "hind" else (front[0], FRONT); u = (t - land) % 1; under = lambda s: ground - move(pivot, s)[1]
        if u <= DUTY: return np.array([reach * (2 * u / DUTY - 1), under(t)])
        keys = [(k - land, x, under(k) if y is None else under(k) + y) for k, x, y in air[which]]; ks, xs, ys = map(np.array, zip(*keys)); v = 2 * reach / DUTY
        def through(vs, ends):
            m = np.gradient(vs, ks); m[0], m[-1] = ends; i = min(np.searchsorted(ks, u, "right") - 1, len(ks) - 2); d = ks[i + 1] - ks[i]; q = (u - ks[i]) / d
            return (2 * q**3 - 3 * q**2 + 1) * vs[i] + (q**3 - 2 * q**2 + q) * d * m[i] + (3 * q**2 - 2 * q**3) * vs[i + 1] + (q**3 - q**2) * d * m[i + 1]
        return np.array([through(xs, (v, v)), through(ys, (-150, 150))])
    def pose(p, which, t, late, shift=(0, 0)):
        """The leg turns and stretches from its pivot, so that the sole is where it has to be."""
        pivot, sole = hind if which == "hind" else front; to = foot(which, t - late); d = sole - pivot; l = np.linalg.norm(d); e, n = d / l, np.array([-d[1], d[0]]) / l
        m = np.linalg.norm(to); k = np.clip(m / l, .72, 1.18); f = to / m; g = np.array([-f[1], f[0]]); a, b = (p - pivot) @ e, (p - pivot) @ n; s, w = smooth(.1 * l, .8 * l, a), smooth(-.12 * l, .42 * l, a)[:, None]
        q = move(pivot, t) + (a + (k - 1) * np.where(a > .75 * l, .75 * l, np.maximum(a, 0)) / .75)[:, None] * f + (b * (1 + (1 - k) * .3 * s))[:, None] * g
        return q * w + move(p, t) * (1 - w) + shift   # the hip and the shoulder stay with the body
    def shape(p, t):
        q = p
        for pivot, weight, angle in (*extra, head): q = q + (turn(q, pivot, angle(t)) - q) * weight(p)[:, None]
        return move(q, t)
    def frames(im):
        body, fl, hl = parts(im, limbs, line, inside, clear); dark = lambda x: x[1] * FAR
        return cell, 2 * reach / DUTY, lambda t: [(pose(fl[0], "front", t, lag, (-12, -6)), dark(fl)), (pose(hl[0], "hind", t, lag, (-12, -6)), dark(hl)), (shape(body[0], t), body[1]), (pose(fl[0], "front", t, 0), fl[1]), (pose(hl[0], "hind", t, 0), hl[1])]
    return frames

V = lambda *a: np.array(a, float)
bound = lambda up, down: [(0, -down), (.12, -1.6 * down), (.24, 0), (.37, up), (.5, 0), (.62, -1.3 * down), (.74, -.2 * down), (.87, .45 * up)]
reindeer = bounder(
    limbs=[([(345, 552), (372, 540), (398, 534), (420, 545), (428, 566), (418, 592), (398, 612), (384, 628), (354, 658), (338, 676), (318, 690), (300, 684), (276, 664), (258, 644), (258, 624), (280, 604), (298, 590)], 6, 1.6),
           ([(558, 560), (570, 536), (594, 526), (612, 534), (630, 548), (640, 560), (664, 574), (690, 590), (712, 606), (720, 624), (708, 656), (692, 684), (666, 688), (646, 675), (622, 656), (598, 640), (578, 616), (562, 592)], 6, 1.6)],
    line=[(350, 552), (366, 590), (400, 614), (440, 621), (458, 630), (492, 630), (500, 618), (540, 613), (580, 604), (606, 584), (622, 552)], inside=(348, 622), clear=(255, 730),
    front=(V(386, 566), V(294, 658)), hind=(V(596, 570), V(688, 648)), cell=(600, 500), at=(410, 352), height=126, reach=84, lift=bound(34, 9), pitch=[(0, -4), (.2, 5), (.36, 8), (.52, -1), (.74, -8), (.88, -7)], lag=.07,
    head=(V(420, 520), lambda p: 1 - smooth(350, 450, p[:, 0] + .25 * (p[:, 1] - 450)), curve([(0, -3), (.25, 4), (.5, 1), (.75, -5)])),
    extra=[(V(600, 492), lambda p: (p[:, 0] > 575) * (1 - smooth(478, 512, p[:, 1])), curve([(0, 10), (.3, -14), (.6, 12), (.85, -4)]))])
bunny = bounder(
    limbs=[([(290, 652), (296, 630), (318, 610), (345, 596), (372, 589), (402, 592), (430, 594), (446, 606), (444, 626), (426, 648), (398, 668), (362, 687), (330, 702), (302, 692), (292, 674)], 3, 1.8),
           ([(545, 565), (551, 532), (573, 505), (600, 495), (632, 500), (656, 519), (678, 545), (700, 575), (727, 606), (748, 638), (757, 670), (740, 706), (702, 716), (672, 698), (645, 669), (620, 646), (586, 646), (558, 626), (546, 596)], 3, 2)],
    line=[(328, 592), (342, 598), (350, 591), (384, 588), (424, 630), (466, 656), (470, 674), (524, 674), (530, 661), (580, 656), (612, 640), (640, 598), (656, 548), (670, 522)], inside=(325, 670), clear=(200, 760),
    front=(V(424, 608), V(306, 676)), hind=(V(606, 562), V(716, 690)), cell=(640, 560), at=(442, 374), height=150, reach=92, lift=bound(58, 12), pitch=[(0, -5), (.2, 8), (.36, 12), (.52, -2), (.74, -12), (.88, -9)], lag=.03,
    head=(V(470, 520), lambda p: 1 - smooth(400, 500, p[:, 0] + .3 * (p[:, 1] - 450)), curve([(0, -3), (.25, 5), (.5, 1), (.75, -6)])),
    extra=[(V(440, 392), lambda p: smooth(10, 110, (p - (440, 392)) @ (.8, -.6)) * ((p - (440, 392)) @ (.6, .8) < 95), curve([(0, 12), (.2, -10), (.45, 4), (.62, 16), (.85, -8)]))])

def main(animal, src, out):
    (w, h), stride, at = globals()[animal](Image.open(src).convert("RGBA")); sheet = Image.new("RGBA", (w * N, h))
    for i in range(N):
        c = np.zeros((h * UP, w * UP, 4))
        for pts, px in at(i / N): draw(c, pts, px)
        a = c[..., 3:]; im = Image.fromarray((np.dstack([c[..., :3] / np.maximum(a, 1e-4), a]).clip(0, 1) * 255).astype("uint8"), "RGBA")
        sheet.paste(im.resize((w, h), Image.LANCZOS), (w * i, 0))
    sheet.save(out); print(f"{animal}: {N} frames of {w} x {h}, stride {stride / h:.3f} of the height")

if __name__ == "__main__": main(*sys.argv[1:4])

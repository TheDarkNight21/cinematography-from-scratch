#!/usr/bin/env python3
"""Generate the "What Log Actually Is" lesson figures as SVG.

Nothing here is drawn by eye: both figures are plotted from the published
transfer functions — Sony's S-Log3 (from the S-Log3 technical summary) and
the Rec.709 OETF — evaluated over real scene luminance. The lesson's claim
is that log spends its code values evenly per stop while a display gamma
spends nearly everything on the top few stops; the figures have to be the
actual maths of that claim or they teach the wrong thing.

Run:  python3 scripts/make-log-diagrams.py
Out:  public/diagrams/log-curve.svg, log-stops.svg
"""

import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "diagrams"

# ————— ink (matches the focal-length figures) —————
PAPER = "#EFE9DE"
LINE = "rgba(34,29,23,0.38)"
GRID = "rgba(34,29,23,0.14)"
INK = "#221D17"
SIGNAL = "#FF6A1A"
FAINT = "rgba(34,29,23,0.55)"

MID_GRAY = 0.18  # 18% reflectance, the anchor of every transfer curve


def slog3(x: float) -> float:
    """Sony S-Log3 OETF: linear reflectance (0.18 = mid gray) -> signal 0..1."""
    if x >= 0.01125:
        return (420.0 + math.log10((x + 0.01) / (0.18 + 0.01)) * 261.5) / 1023.0
    return (x * (171.2102946929 - 95.0) / 0.01125 + 95.0) / 1023.0


def rec709(x: float) -> float:
    """Rec.709 OETF: linear scene light -> signal 0..1. Clips above 1.0."""
    x = min(x, 1.0)
    if x < 0.018:
        return 4.5 * x
    return 1.099 * math.pow(x, 0.45) - 0.099


def lin(stops: float) -> float:
    """Scene luminance at this many stops from middle gray."""
    return MID_GRAY * (2.0 ** stops)


# ——————————————————————————————————————————————
# Figure 1 — the two curves over scene stops
# ——————————————————————————————————————————————

W, H = 600, 420
ML, MR, MT, MB = 58, 20, 26, 56  # margins
PW, PH = W - ML - MR, H - MT - MB
S_MIN, S_MAX = -8.0, 8.0  # stops from middle gray on the x axis


def sx(stops: float) -> float:
    return ML + PW * (stops - S_MIN) / (S_MAX - S_MIN)


def sy(signal: float) -> float:
    return MT + PH * (1.0 - signal)


def polyline(fn, color, width=2.5, dash=""):
    pts = []
    n = 400
    for i in range(n + 1):
        s = S_MIN + (S_MAX - S_MIN) * i / n
        v = fn(lin(s))
        pts.append(f"{sx(s):.1f},{sy(min(v, 1.0)):.1f}")
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (
        f'<polyline points="{" ".join(pts)}" fill="none" stroke="{color}" '
        f'stroke-width="{width}"{d}/>'
    )


def text(x, y, s, size=12, color=INK, anchor="start", style=""):
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{color}" '
        f'text-anchor="{anchor}" font-family="Georgia, serif"{style}>{s}</text>'
    )


def curve_figure() -> str:
    p = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
        f'font-family="Georgia, serif">',
        f'<rect width="{W}" height="{H}" fill="{PAPER}"/>',
    ]
    # grid: every 2 stops vertical, every 25% horizontal
    s = -8
    while s <= 8:
        x = sx(s)
        p.append(
            f'<line x1="{x:.1f}" y1="{MT}" x2="{x:.1f}" y2="{MT + PH}" '
            f'stroke="{GRID}" stroke-width="1"/>'
        )
        label = "mid gray" if s == 0 else f"{s:+d}"
        p.append(text(x, MT + PH + 18, label, 11, FAINT, "middle"))
        s += 2
    for q in (0.25, 0.5, 0.75, 1.0):
        y = sy(q)
        p.append(
            f'<line x1="{ML}" y1="{y:.1f}" x2="{ML + PW}" y2="{y:.1f}" '
            f'stroke="{GRID}" stroke-width="1"/>'
        )
        p.append(text(ML - 8, y + 4, f"{int(q * 100)}%", 11, FAINT, "end"))
    # axes
    p.append(
        f'<rect x="{ML}" y="{MT}" width="{PW}" height="{PH}" fill="none" '
        f'stroke="{LINE}" stroke-width="1.5"/>'
    )
    p.append(text(ML + PW / 2, H - 12, "scene brightness, in stops from middle gray", 12, INK, "middle"))
    p.append(
        f'<text x="16" y="{MT + PH / 2}" font-size="12" fill="{INK}" text-anchor="middle" '
        f'font-family="Georgia, serif" transform="rotate(-90 16 {MT + PH / 2})">recorded signal</text>'
    )
    # the 709 clip point: solve rec709(x)=1 -> x=1.0 -> stops = log2(1/0.18)
    clip_stops = math.log2(1.0 / MID_GRAY)
    xc = sx(clip_stops)
    p.append(
        f'<line x1="{xc:.1f}" y1="{MT}" x2="{xc:.1f}" y2="{MT + PH}" '
        f'stroke="{SIGNAL}" stroke-width="1" stroke-dasharray="4 4"/>'
    )
    p.append(text(xc + 5, MT + 16, f"Rec.709 clips here (+{clip_stops:.1f})", 11, SIGNAL))
    # curves
    p.append(polyline(rec709, FAINT, 2.5, dash="6 4"))
    p.append(polyline(slog3, SIGNAL, 3))
    # curve labels
    p.append(text(sx(-3.4), sy(rec709(lin(-3.4))) + 20, "Rec.709 (display gamma)", 12, FAINT))
    p.append(text(sx(5.6), sy(slog3(lin(4.4))) - 8, "S-Log3", 13, SIGNAL, style=' font-weight="bold"'))
    # mid-gray markers on each curve
    for fn, c in ((slog3, SIGNAL), (rec709, FAINT)):
        p.append(
            f'<circle cx="{sx(0):.1f}" cy="{sy(fn(MID_GRAY)):.1f}" r="4" '
            f'fill="{c}" stroke="{PAPER}" stroke-width="1.5"/>'
        )
    p.append(
        text(sx(0) - 6, sy(slog3(MID_GRAY)) - 10, f"{slog3(MID_GRAY) * 100:.0f}%", 11, SIGNAL, "end")
    )
    p.append("</svg>")
    return "\n".join(p)


# ——————————————————————————————————————————————
# Figure 2 — where the code values go, stop by stop
# ——————————————————————————————————————————————

W2, H2 = 600, 240
BAR_H = 46
ML2, MR2 = 58, 20
BW = W2 - ML2 - MR2


def stops_bar(p, y, fn, name, color, lo=-8, hi=8):
    """One horizontal bar: full width = signal range this curve can record;
    each segment = the slice of that range one stop of scene light occupies."""
    p.append(text(ML2 - 8, y + BAR_H / 2 + 4, name, 12, INK, "end"))
    prev = None
    for s in range(lo, hi + 1):
        raw = fn(lin(s))
        v = min(raw, 1.0)
        if prev is not None:
            x0, x1 = ML2 + BW * prev, ML2 + BW * v
            wide = (x1 - x0) > 26
            fill = color if (s % 2 == 0) else "none"
            p.append(
                f'<rect x="{x0:.1f}" y="{y}" width="{max(x1 - x0, 0.6):.1f}" height="{BAR_H}" '
                f'fill="{fill}" fill-opacity="0.18" stroke="{LINE}" stroke-width="1"/>'
            )
            if wide:
                # the last cell ends where the curve saturates, not at a full stop
                label = f"{s - 1:+d} to clip" if raw >= 1.0 else f"{s - 1:+d} to {s:+d}"
                p.append(text((x0 + x1) / 2, y + BAR_H / 2 + 4, label, 10, FAINT, "middle"))
        prev = v
        if raw >= 1.0:
            break
    p.append(text(ML2, y - 8, f"0%", 10, FAINT, "start"))
    p.append(text(ML2 + BW, y - 8, "100% of the signal", 10, FAINT, "end"))


def stops_figure() -> str:
    p = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W2} {H2}" '
        f'font-family="Georgia, serif">',
        f'<rect width="{W2}" height="{H2}" fill="{PAPER}"/>',
    ]
    stops_bar(p, 34, rec709, "Rec.709", INK)
    stops_bar(p, 140, slog3, "S-Log3", SIGNAL)
    p.append(
        text(
            W2 / 2,
            H2 - 14,
            "each cell = one stop of scene light; cell width = how much of the recording it gets",
            11,
            FAINT,
            "middle",
        )
    )
    p.append("</svg>")
    return "\n".join(p)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "log-curve.svg").write_text(curve_figure())
    (OUT / "log-stops.svg").write_text(stops_figure())
    clip = math.log2(1.0 / MID_GRAY)
    # sanity: report the numbers the lesson quotes
    print(f"S-Log3 mid gray -> {slog3(MID_GRAY) * 100:.1f}% signal")
    print(f"Rec.709 mid gray -> {rec709(MID_GRAY) * 100:.1f}% signal")
    print(f"Rec.709 clips at +{clip:.2f} stops over mid gray")
    top = slog3(lin(clip))
    print(f"S-Log3 at the 709 clip point: {top * 100:.1f}% — headroom above: {(1 - top) * 100:.1f}%")
    print("wrote", OUT / "log-curve.svg", "and", OUT / "log-stops.svg")

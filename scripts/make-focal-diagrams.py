#!/usr/bin/env python3
"""Generate the Focal Length lesson's figures as SVG.

Nothing here is drawn by eye: every frame is a real pinhole projection of the
same little scene, with the camera distance solved so the subject is framed
identically at each focal length. That is the whole lesson — only the
background changes — so the figures have to be honest about it or they teach
the wrong thing.

Run:  python3 scripts/make-focal-diagrams.py
Out:  public/diagrams/focal-geometry.svg, focal-frame-{24,50,85}.svg
"""

from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "diagrams"

# ————— the scene, in metres —————
SENSOR_W, SENSOR_H = 36.0, 24.0   # full frame
FRAME_W = 0.70                     # head-and-shoulders: 70 cm of subject
FRAME_H = FRAME_W * SENSOR_H / SENSOR_W
CAM_Y = 1.48                       # camera height, aimed level
SUBJ_X = -0.10                     # subject a touch left of centre, so the
                                   # marked window stays clear of their head
WALL_BEHIND = 3.0                  # facade 3 m behind the subject
LENGTHS = [24, 50, 85]

# ————— ink —————
PAPER = "#EFE9DE"      # inside the frame, a shade off the script page
WALL = "#E2D9C9"
WINDOW = "#CFC4B0"
LINE = "rgba(34,29,23,0.38)"
INK = "#221D17"
SIGNAL = "#FF6A1A"
FAINT = "rgba(34,29,23,0.55)"


def distance(f_mm: float) -> float:
    """Camera distance that frames FRAME_W across the sensor at this length."""
    return (f_mm / 1000.0) * (FRAME_W / (SENSOR_W / 1000.0))


def bg_width(f_mm: float) -> float:
    """Metres of the facade behind the subject that end up in the frame."""
    d = distance(f_mm)
    return FRAME_W * (d + WALL_BEHIND) / d


# ——————————————————————————————————————————————
# Figure 1 — the three frames
# ——————————————————————————————————————————————

FRAME_PX_W, FRAME_PX_H = 600, 400  # 3:2


def project(x, y, z, f_mm):
    """World point -> pixel in the frame. Camera at origin, height CAM_Y."""
    u = f_mm * x / z                      # mm on the sensor
    v = f_mm * (y - CAM_Y) / z
    px = FRAME_PX_W * (u + SENSOR_W / 2) / SENSOR_W
    py = FRAME_PX_H * (SENSOR_H / 2 - v) / SENSOR_H
    return px, py


def rect_from_world(x0, x1, y0, y1, z, f):
    a = project(x0, y1, z, f)
    b = project(x1, y0, z, f)
    return a[0], a[1], b[0] - a[0], b[1] - a[1]


def frame_svg(f: int) -> str:
    d = distance(f)
    zw = d + WALL_BEHIND          # facade
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {FRAME_PX_W} {FRAME_PX_H}" '
        f'role="img" aria-label="Rendered frame at {f} millimetres">',
        f'<defs><clipPath id="f"><rect width="{FRAME_PX_W}" height="{FRAME_PX_H}"/></clipPath></defs>',
        f'<rect width="{FRAME_PX_W}" height="{FRAME_PX_H}" fill="{PAPER}"/>',
        '<g clip-path="url(#f)">',
    ]

    # The facade: a wall with a window every metre, from -8 m to +8 m.
    x, y, w, h = rect_from_world(-9, 9, 0, 3.4, zw, f)
    parts.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{WALL}"/>')
    ground = project(0, 0, zw, f)[1]
    parts.append(f'<line x1="0" y1="{ground:.1f}" x2="{FRAME_PX_W}" y2="{ground:.1f}" stroke="{LINE}"/>')
    # Windows sit on the half-metre so one of them flanks the head even in the
    # tightest frame — the marked window is the same window in all three.
    for i in range(-9, 10):
        cx = i + 0.5
        for (wy0, wy1) in ((1.15, 2.15), (2.45, 3.15)):
            x, y, w, h = rect_from_world(cx - 0.28, cx + 0.28, wy0, wy1, zw, f)
            if x + w < -20 or x > FRAME_PX_W + 20:
                continue
            marked = cx == 0.5 and wy0 == 1.15
            parts.append(
                f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" '
                + (f'fill="{SIGNAL}" fill-opacity="0.22" stroke="{SIGNAL}" stroke-width="2.5"/>'
                   if marked else
                   f'fill="{WINDOW}" stroke="{LINE}" stroke-width="1"/>')
            )

    # Two lamp posts on the pavement, 1 m in front of the facade.
    for lx in (-1.6, 1.6):
        zp = zw - 1.0
        x, y, w, h = rect_from_world(lx - 0.045, lx + 0.045, 0, 2.6, zp, f)
        parts.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{LINE}"/>')

    # The subject, at z = d. Same size in every frame, by construction.
    head = project(SUBJ_X, 1.60, d, f)
    head_r = abs(project(SUBJ_X + 0.105, 1.60, d, f)[0] - head[0])
    sh_l_top = project(SUBJ_X - 0.24, 1.42, d, f)
    sh_r_top = project(SUBJ_X + 0.24, 1.42, d, f)
    sh_l_bot = project(SUBJ_X - 0.30, 0.9, d, f)
    sh_r_bot = project(SUBJ_X + 0.30, 0.9, d, f)
    neck_l = project(SUBJ_X - 0.06, 1.47, d, f)
    neck_r = project(SUBJ_X + 0.06, 1.47, d, f)
    parts.append(
        f'<path d="M {neck_l[0]:.1f} {neck_l[1]:.1f} L {sh_l_top[0]:.1f} {sh_l_top[1]:.1f} '
        f'L {sh_l_bot[0]:.1f} {sh_l_bot[1]:.1f} L {sh_r_bot[0]:.1f} {sh_r_bot[1]:.1f} '
        f'L {sh_r_top[0]:.1f} {sh_r_top[1]:.1f} L {neck_r[0]:.1f} {neck_r[1]:.1f} Z" fill="{INK}"/>'
    )
    parts.append(f'<circle cx="{head[0]:.1f}" cy="{head[1]:.1f}" r="{head_r:.1f}" fill="{INK}"/>')
    parts.append("</g>")

    # Corner slug: the length, and how far back you had to stand.
    parts.append(
        f'<rect x="0" y="0" width="{FRAME_PX_W}" height="{FRAME_PX_H}" fill="none" '
        f'stroke="rgba(34,29,23,0.25)" stroke-width="2"/>'
    )
    # Just the length. The distance lives in the caption, where it can be read.
    parts.append(
        f'<g font-family="system-ui, sans-serif" font-size="18" font-weight="600">'
        f'<rect x="14" y="14" width="76" height="32" fill="{INK}"/>'
        f'<text x="26" y="36" fill="{PAPER}">{f}mm</text></g>'
    )
    parts.append("</svg>")
    return "\n".join(parts)


# ——————————————————————————————————————————————
# Figure 2 — why: the view from above
# ——————————————————————————————————————————————

W, H = 1200, 640
PPM = 100.0          # pixels per metre, top-down
CX = W / 2
WALL_Y = 70.0
SUBJ_Y = WALL_Y + WALL_BEHIND * PPM   # subject sits 3 m in front of the facade


def top_svg() -> str:
    d24, d85 = distance(24), distance(85)
    cam24_y = SUBJ_Y + d24 * PPM
    cam85_y = SUBJ_Y + d85 * PPM
    half = FRAME_W / 2 * PPM          # the subject's half-width, in px

    def cone(cam_y, colour, opacity):
        """Sight lines from the camera past the subject's edges to the wall."""
        t = (cam_y - WALL_Y) / (cam_y - SUBJ_Y)
        wall_half = half * t
        return (
            f'<path d="M {CX} {cam_y:.1f} L {CX - wall_half:.1f} {WALL_Y} '
            f'L {CX + wall_half:.1f} {WALL_Y} Z" fill="{colour}" fill-opacity="{opacity}" '
            f'stroke="{colour}" stroke-width="1.5"/>',
            wall_half,
        )

    cone85, half85 = cone(cam85_y, INK, 0.10)
    cone24, half24 = cone(cam24_y, SIGNAL, 0.16)

    def camera(cy, label, sub, colour):
        return (
            f'<g><rect x="{CX - 26}" y="{cy:.1f}" width="52" height="30" rx="4" fill="{colour}"/>'
            f'<circle cx="{CX}" cy="{cy + 15:.1f}" r="9" fill="{PAPER}"/>'
            f'<text x="{CX + 44}" y="{cy + 14:.1f}" font-size="21" font-weight="700" fill="{INK}">{label}</text>'
            f'<text x="{CX + 44}" y="{cy + 34:.1f}" font-size="16" fill="{FAINT}">{sub}</text></g>'
        )

    def span(y, x0, x1, text, colour):
        return (
            f'<g stroke="{colour}" stroke-width="2">'
            f'<line x1="{x0:.1f}" y1="{y}" x2="{x1:.1f}" y2="{y}"/>'
            f'<line x1="{x0:.1f}" y1="{y - 7}" x2="{x0:.1f}" y2="{y + 7}"/>'
            f'<line x1="{x1:.1f}" y1="{y - 7}" x2="{x1:.1f}" y2="{y + 7}"/></g>'
            f'<text x="{(x0 + x1) / 2:.1f}" y="{y - 14}" text-anchor="middle" font-size="18" '
            f'font-weight="600" fill="{colour}">{text}</text>'
        )

    return "\n".join([
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" '
        f'aria-label="Top-down diagram: at 24mm you stand 0.5 m away and 5.2 m of the wall '
        f'behind your subject lands in the frame; at 85mm you stand 1.7 m away and only 2.0 m does.">',
        f'<rect width="{W}" height="{H}" fill="{PAPER}"/>',
        '<g font-family="system-ui, sans-serif">',
        # the facade
        f'<line x1="60" y1="{WALL_Y}" x2="{W - 60}" y2="{WALL_Y}" stroke="{INK}" stroke-width="3"/>',
        f'<text x="60" y="{WALL_Y - 18}" font-size="17" fill="{FAINT}">The wall behind them — 3 m back</text>',
        cone85, cone24,
        # spans on the wall
        span(WALL_Y + 46, CX - half24, CX + half24, f"{bg_width(24):.1f} m of wall", SIGNAL),
        span(WALL_Y + 104, CX - half85, CX + half85, f"{bg_width(85):.1f} m of wall", INK),
        # the subject
        f'<circle cx="{CX}" cy="{SUBJ_Y}" r="13" fill="{INK}"/>',
        f'<line x1="{CX - half}" y1="{SUBJ_Y}" x2="{CX + half}" y2="{SUBJ_Y}" stroke="{INK}" stroke-width="2"/>',
        f'<text x="{CX + half + 16}" y="{SUBJ_Y + 6}" font-size="17" fill="{FAINT}">'
        f'same {FRAME_W:.1f} m of subject in the frame — identical framing</text>',
        camera(cam24_y, "24 mm", f"stand {d24:.1f} m back", SIGNAL),
        camera(cam85_y, "85 mm", f"stand {d85:.1f} m back", INK),
        f'<text x="60" y="{H - 26}" font-size="19" font-weight="600" fill="{INK}">'
        f'The lens never moved the background. Your feet did.</text>',
        "</g></svg>",
    ])


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "focal-geometry.svg").write_text(top_svg())
    for f in LENGTHS:
        (OUT / f"focal-frame-{f}.svg").write_text(frame_svg(f))
    for f in LENGTHS:
        print(f"{f}mm: stand {distance(f):.2f} m back, {bg_width(f):.2f} m of wall in frame")


if __name__ == "__main__":
    main()

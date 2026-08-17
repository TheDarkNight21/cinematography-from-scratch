#!/usr/bin/env python3
"""Generate Grade Lab practice images.

Each exercise ships two images:
  ref.jpg  — the original photo (the look to match)
  flat.jpg — the original pushed through the INVERSE of a hidden target
             grade, using the exact inverse of the browser pipeline in
             components/grade-lab.tsx. Applying the target settings to
             flat.jpg reproduces ref.jpg (up to JPEG rounding), so a
             perfect grade is actually achievable.

Pipeline (forward, as in the browser):
  1. exposure   v *= 2^ev
  2. temp/tint  r *= 1+0.0022t, b *= 1-0.0022t, g *= 1-0.0022ti
  3. contrast   v = (v-0.5) * 2^(c/100) + 0.5
  4. blacks     bl>=0: v = v(1-l)+l (lift);  bl<0: v = (v-l)/(1-l), l=|bl|*0.0012
  5. saturation L = luma(v); v = L + (v-L)(1+s/100)

Source photos (Wikimedia Commons, CC0):
  paris.jpg  "Cafe in Paris - 001"                    — Nicolas Vigier
  tanger.jpg "Cafe Tingis, Tanger"                    — Nicolas Vigier
  sunset.jpg "Sunset over Trommekilen from Norrkila 6" — W.carter

Usage: python3 scripts/make-lab.py <src-dir>
Reads <src-dir>/{paris,tanger,sunset}.jpg, writes public/lab/<exercise>/.
Targets here must stay in sync with lib/lab.ts.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image

LUMA = np.array([0.2126, 0.7152, 0.0722])

# Must match lib/lab.ts
TARGETS = {
    "white-balance": {  # Cafe Tingis: cold/green cast to rescue
        "src": "tanger.jpg",
        "ev": 0.3, "temp": 45, "tint": 10, "contrast": 10, "blacks": 0, "sat": 15,
    },
    "log-to-life": {  # Paris cafe: full log-style flatten
        "src": "paris.jpg",
        "ev": 0.25, "temp": 0, "tint": 0, "contrast": 45, "blacks": -35, "sat": 40,
    },
    "golden-hour": {  # Trommekilen sunset: rebuild the sunset grade
        "src": "sunset.jpg",
        "ev": 0.15, "temp": 35, "tint": 18, "contrast": 25, "blacks": -15, "sat": 45,
    },
}

WIDTH = 1280


def luma(v):
    return v @ LUMA


def degrade(v, t):
    """Apply the inverse pipeline in reverse order: flat = P^-1(ref, target)."""
    # 5^-1 saturation (luma is preserved by the forward op, so this is exact)
    m = 1 + t["sat"] / 100
    L = luma(v)[..., None]
    v = L + (v - L) / m
    # 4^-1 blacks: inverse of lift is crush and vice versa
    l = abs(t["blacks"]) * 0.0012
    if t["blacks"] > 0:      # forward lifts -> inverse crushes
        v = (v - l) / (1 - l)
    elif t["blacks"] < 0:    # forward crushes -> inverse lifts
        v = v * (1 - l) + l
    # 3^-1 contrast
    k = 2 ** (t["contrast"] / 100)
    v = (v - 0.5) / k + 0.5
    # 2^-1 temp/tint
    v = v / np.array([1 + 0.0022 * t["temp"], 1 - 0.0022 * t["tint"], 1 - 0.0022 * t["temp"]])
    # 1^-1 exposure
    v = v / (2 ** t["ev"])
    return np.clip(v, 0, 1)


def main(src_dir):
    out_root = Path(__file__).resolve().parent.parent / "public" / "lab"
    for name, t in TARGETS.items():
        img = Image.open(Path(src_dir) / t["src"]).convert("RGB")
        img = img.resize((WIDTH, int(img.height * WIDTH / img.width)), Image.LANCZOS)
        v = np.asarray(img).astype(np.float64) / 255.0
        flat = (degrade(v, t) * 255).round().astype(np.uint8)
        out = out_root / name
        out.mkdir(parents=True, exist_ok=True)
        img.save(out / "ref.jpg", quality=88)
        Image.fromarray(flat).save(out / "flat.jpg", quality=92)
        print(f"{name}: wrote ref.jpg + flat.jpg ({img.size[0]}x{img.size[1]})")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")

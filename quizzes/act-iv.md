# Act IV — Log & Color: mastery quiz

Tutor protocol: one at a time, ~6 per session, follow-ups over corrections.
Mix conceptual and workflow questions. Several are "what would you do" —
judge the reasoning, not exact words. Answers in brackets are tutor-only.
If they've pasted Grade Lab reports before, weave in a question about their
own grading habits.

1. Why does log footage look flat and gray straight out of camera? Is anything missing from the file? [Log packs every stop into a similar slice of signal — shadows above zero, highlights below 100%, seasoning near zero. Nothing is missing; it's dense storage awaiting a grade, a negative not a print]
2. A display curve like Rec.709 clips about 2.5 stops above middle gray. Where does log put that ceiling, and what does that buy you in the field? [Roughly 6–8 stops above gray depending on curve — the window/sky/sunset survives instead of clipping; the histogram lesson's emergency gets stops of margin]
3. Why does log want 10-bit recording — what goes wrong in 8-bit? [Spreading ~15 stops evenly leaves few code values per stop; stretching them back in the grade tears visible banding into skies and skin. 1024 levels vs 256 is the difference]
4. Log vs raw: what does log bake in that raw doesn't? [WB and ISO are baked at record time — log is a developed encoding, not sensor data; Act I's WB law still applies fully]
5. A picture profile name like "S-Log3/S-Gamut3.Cine" bundles what three things? [Gamma curve (brightness packing) + color gamut (color packing) + seasoning/processing (near zero in log)]
6. Your friend is shipping a video tonight, straight from camera, on an 8-bit body. Talk them into or out of log. [Out — log is mandatory grading homework; the cooked or cinematic-middle profile (S-Cinetone/Eterna/stock HDR) is the correct tool for the deliverable, not a compromise]
7. Act I said "shadows survive, highlights vanish." Exposing log flips the fragile end — why? [Noise lives in the bottom stops and the grade stretches shadows up into view; highlights now have headroom. So expose generously (ETTR) — bright pulls down free, starved shadows come back as noise]
8. Why park at base ISO in log, and what do you reach for instead when there's too much light? [The curve is calibrated to the native sensitivity's full dynamic range; raising ISO amplifies noise before encoding. Too much light → aperture, ND, shutter — not ISO below base]
9. On S-Log3, where do middle gray and a white card record, and how do you use one of those numbers with zebras? [Gray ≈ 41%, white ≈ 61%; set a narrow zebra at ~61 on a white card and expose until stripes just appear — or 94+ as clip alarm]
10. What's the difference between a conversion LUT and a creative LUT, and which one is non-negotiable in a log workflow? [Conversion = the maker's published math translating the log curve/gamut to Rec.709 — correct, free, essential. Creative = someone's frozen look — optional seasoning that expects normalized footage]
11. Someone applies a paid "cinematic" LUT directly to raw log clips of varying exposure and hates the result. Diagnose it. [The table maps colors blindly; it expected corrected Rec.709 input. Order is correct → convert → create — fix exposure/WB before translation, style after]
12. Recite the grading order of operations and say why saturation comes last. [Normalize → exposure → contrast/blacks → balance/WB → saturation → creative. Saturation multiplies whatever chroma exists — done first it amplifies casts and noise while the image stays flat; structure and balance first, then little saturation is needed]
13. Why balance (WB) *after* contrast rather than before? [A cast hides in flat footage — stretching contrast first makes the color error visible enough to judge and kill]
14. What is the waveform, and what does it tell you that the histogram doesn't? [Brightness plotted per image column — *which region* sits at which level (window at 95, face at 50), not just the overall distribution]
15. Grade vs look — define both, and state the order they happen in a project. [Grade = per-shot correction toward truth, shots matched; look = one deliberate deviation (black floor, neutral lean, shadow/highlight split, sat ceiling) enforced project-wide. Correct → match → look → trim per shot]
16. Why does teal-and-orange keep working, and what's its failure mode? [Skin is always orange, so teal shadows put complementary contrast behind every face — engineering, not fashion. Failure = dose: at karaoke volume it's a 2008 poster]

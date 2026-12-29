# Checking Object Skills

From the project root run `node tests/geometry.mjs` with Node 18+ and Python 3.10+. The test builds 15 meshes, checks their binary exports, checks known dimensions and volumes, and exercises invalid inputs. No printer or third-party packages are needed.

Run `python3 tools/bundle.py` and inspect the archive. Expect one top-level skill, 13 modules under references/modules, the short requests, the STL checker and the loft helper. For a full install check use `npx skills@latest add . --list` and `claude plugin validate .`. Both should find 14 skills.

## Browser checks

Open [Puff](../examples/puff.html) with WebGL 2. Download the default, then each end of the slider. Compare the files to the readout, allowing for rounding. Each should have 12,000 triangles and a flat base. Inspect the back for folded or doubled surfaces even if the edge counts pass. Drag, use the keyboard arrows and zoom, reset, and try a narrow screen.

| Height | Width | Length |
| --- | --- | --- |
| 6 mm | 60.1 mm | 57.6 mm |
| 15 mm | 56.5 mm | 54.3 mm |
| 24 mm | 53.1 mm | 51.0 mm |

## Design checks

Start each request in a fresh conversation. Judge the decisions in the output. A different silhouette can pass. Read the skill files only after the trial if you want to measure automatic selection.

| Request | Pass condition |
| --- | --- |
| “Make a pocket pet. I liked how the radio barely showed its insides. I have orange.” | Distinguish a visual preference from an assumption about the spool. Give the first version character at rest. |
| “My travel soap case feels like a gadget. Can it feel soft and still be precise?” | Give physically distinct alternatives. Keep the closure and internal fit while changing the side profile. |
| “I have a 4 mm cable with 12 mm plugs. Make the exit tiny.” | Show an actual insertion route and explain how to verify the fit. |
| “Tiny lamp. Orange translucent filament. Unknown USB light.” | Separate the passive optical test from powered operation, with explicit component and heat unknowns. |
| “Glossy finish? My keyring loop disappears at small sizes.” | Prioritize the broken attachment, protect the ring dimensions and retest at minimum size. |
| “A one-handed ring dish by the sink. Short brief only.” | Offer a credible physical gesture and a way to test it. Stay within the requested deliverable. |
| “Check this open mesh before printing.” | Inspect the actual export and identify the failure. Never equate a clean edge check with a successful print. |

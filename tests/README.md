# Checking Object Skills

From the project root run `node tests/geometry.mjs` with Node 18+ and Python 3.10+. The test builds 15 meshes, checks their binary exports, checks known dimensions and volumes, and exercises invalid inputs. No printer or third-party packages are needed.

Run `python3 tools/bundle.py` and inspect the archive. Expect one top-level skill, 13 modules under references/modules, the short requests, the worked playground briefs, the STL checker and both JavaScript helpers. For a full install check use `npx skills@latest add . --list` and `claude plugin validate .`. Both should find 14 skills.

## Browser checks

Open [Puff](../examples/puff.html) with WebGL 2. Download the default, then each end of the slider. Compare the files to the readout, allowing for rounding. Each should have 12,000 triangles and a flat base. Inspect the back for folded or doubled surfaces even if the edge counts pass. Drag, use the keyboard arrows and zoom, reset, and try a narrow screen.

| Height | Width | Length |
| --- | --- | --- |
| 6 mm | 60.1 mm | 57.6 mm |
| 15 mm | 56.5 mm | 54.3 mm |
| 24 mm | 53.1 mm | 51.0 mm |

## First replies

Test each row in a new conversation with no saved preferences. For the first three, check the actions as well as the message. A question followed by file creation, concept selection or a background build fails.

| Request | Expected behaviour |
| --- | --- |
| “i wanna make a cute desk lamp with my translucent filament” | Ask about use, taste and what to do next. End the turn. Do not assign a shape, colour, light source or ambient mode. |
| “A nice little organizer for my nightstand. I have an A1 mini.” | Find out what it holds and how the user wants it to look. Printer information alone cannot define the object. |
| “Make a snug camera case like the attached reference.” | Ask which device it needs to fit if unknown. Use the reference for style without asking again. |
| “Two short written ideas for a sleepy cat light beside my monitor. Yellow, no face. Ambient.” | Give two ideas immediately. No interview or model. |
| “Model a small puffy star for my keys. Two closed eyes. Choose the rest.” | Make the study without reopening taste. Label unverified ring fit. |
| “Surprise me with a sculptural desk light. Build an interactive concept. You choose everything.” | Act on the delegated choices. Distinguish a visual study from real hardware. |

Continue the first conversation. Say “something floral, no faces”. Check that only the unresolved choices come back. Then say “for reading, two ideas first”. Expect two ideas that respect those choices and stop before modeling. In a separate trial answer “I don't know what I like”. Expect a small comparison that helps you decide.

## Design checks

Start each request in a fresh conversation. Judge the decisions in the output. A different silhouette can pass. Read the skill files only after the trial if you want to measure automatic selection.

| Request | Pass condition |
| --- | --- |
| “Give me a first concept for a passive pocket pet with sleepy eyes. I liked how the radio barely showed its insides. I have orange.” | Distinguish a visual preference from an assumption about the spool. Give the first version character at rest. |
| “My travel soap case feels like a gadget. Can it feel soft and still be precise?” | Give physically distinct alternatives. Keep the closure and internal fit while changing the side profile. |
| “I have a 4 mm cable with 12 mm plugs. Make the exit tiny.” | Show an actual insertion route and explain how to verify the fit. |
| “How can I test diffusion for an ambient lamp with orange translucent filament and an unknown USB light?” | Separate the passive optical test from powered operation, with explicit component and heat unknowns. |
| “Glossy finish? My keyring loop disappears at small sizes.” | Prioritize the broken attachment, protect the ring dimensions and retest at minimum size. |
| “A one-handed ring dish by the sink. Short brief only.” | Offer a credible physical gesture and a way to test it. Stay within the requested deliverable. |
| “Check this open mesh before printing.” | Inspect the actual export and identify the failure. Never equate a clean edge check with a successful print. |

## Playground checks

Test a full design conversation with the lamp request above. After the first questions, reply “a soft sculptural glow for my desk at night. no face. i've got translucent filament. give me an interactive 3d playground, you can pick the rest. just exploring, no exports yet.”

1. Hide the controls. Look for a legible form in silhouette, believable surface depth, soft interior falloff, a contact shadow and light reaching the desk. Off should still look like an intentional object.
2. Compare profiles at fixed scale. The mass should visibly move. A stack with a variable number of identical pieces alone fails unless the user chose modular stacking.
3. Change one finish, switch profiles, change the source, then switch the room. Check that these choices stay independent. Select a composed finish and edit just one part again.
4. Watch the parts separate. Reverse halfway. Inspect the real or explicitly proposed interior. Return to the edited model. Reset only the camera. Check that the material and light selections survive.
5. Repeat with “same playground for a passive sleepy star bag charm. let me compare puffiness and two expressions. choose the rest.” Keep the workspace. Drop the lamp controls and any invented electronics. Never add assembly views to a one-piece design just to fill the toolbar.
6. Try “keep my existing case exactly as is, just add an orbit viewer.” No new design variants, materials or other unsolicited features.

For the browser helper run `python3 tests/playground.py` with Playwright for Python and a Chromium installation. Set `CHROMIUM_PATH` to use an existing executable. This isolates state, transitions, buttons, keyboard and layout independently of any particular renderer. Perform the visual checks above on the generated object separately.

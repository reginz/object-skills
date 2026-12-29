# Object Skills

Industrial design skills for AI agents. Start with an idea in your own words, turn it around in 3D, and figure out what to print first.

> i want to play with how puffy a little star can get

[![Three orange stars at the same angle, from a slim silhouette to a full rounded body](examples/puff.png)](https://raw.githubusercontent.com/reginz/object-skills/main/examples/puff.html)

[Download the star study](https://raw.githubusercontent.com/reginz/object-skills/main/examples/puff.html) · [Read the source](examples/puff.html)

Save the HTML file and open it in a browser with WebGL 2. Drag to turn the star, change its fullness and download the STL. The same mesh drives the preview and the file. The star is a shape study with a flat back. It hasn't been test printed.

## Why I made this

I got a little star keychain and an interactive playground out of one long prompt. Then I wanted to make a lamp and found myself writing another design brief just to get started.

I wanted to be able to say “let's make a desk lamp with my translucent filament” and get to the interesting questions sooner. How much of the inside should show? What does it look like switched off? Could I print just a slice to see where the shadows fall?

Object Studio picks the skills that matter for the object you're making. Each one also works on its own.

## Start with a conversation

> i want to make a cute desk lamp with my translucent filament

What would you like the lamp to light up? What does “cute” mean to you? Would you like to see a few ideas first or go straight to a 3D model?

That's the first turn. The model waits for your reply. A photo, a few words or “you choose” are all useful answers. If you've already given enough direction for the next step, it can get started right away.

> for reading. something floral, no faces. show me two ideas first.

Now you can compare how two shapes direct the light onto a page before investing in a model.

## From an idea to a playground

> Ambient glow. Soft and sculptural, no face. Let me play with it in 3D.

Try a squat shade and a tall one from the same angle. Pick a colour for just the foot. Turn off the light, then switch to daylight. Lift the shade to see how the pieces meet. When you put it back, the lamp should still have the foot you chose.

Try a bag charm next. The workspace stays familiar while the choices change. Compare the thickness from the side, swap the eyes, then check how the ring threads through the top.

The [worked examples](skills/object-configurator/references/playgrounds.md) show how much detail the agent should supply from a short answer. The shapes and colours are examples. Bring a reference, keep an existing design or ask the agent to propose something.

## Install

Pick one route.

**Skills CLI** — run this in your project and select all 14 for the complete workflow.

```sh
npx skills@latest add reginz/object-skills
```

**Claude Code** — run these two commands inside Claude Code.

```text
/plugin marketplace add reginz/object-skills
/plugin install objects@reginz
```

Try a normal request, or invoke the plugin directly with `/objects:object-studio make me a tiny desk lamp`.

**Single upload** — for Claude users with custom skill uploads, download the [repository](https://github.com/reginz/object-skills/archive/refs/heads/main.zip), extract it and run `python3 tools/bundle.py` from the project root. Upload the generated `dist/object-studio.zip`. This gives you one entry point with the other 13 modules inside. The repository ZIP itself is a collection.

### Updating

For an existing Claude Code plugin install, run these in your terminal, then start a fresh conversation.

```sh
claude plugin marketplace update reginz
claude plugin update objects@reginz
```

For a single upload, rebuild the ZIP from the latest copy and replace the earlier upload. For the Skills CLI, rerun the install command for this collection.

## Try it

| Say this | What to look for |
| --- | --- |
| “Make a 3D study of a sleepy star for my keys, with two little eyes. You choose the rest.” | A face that works at rest, a sculpted side profile and space to thread a real ring. |
| “Model an ambient desk lamp shaped like a folded leaf. Use translucent filament.” | Compare daylight and evening, check the sightline, then test a curved piece of the shade. |
| “Keep the lid. Make the case feel less like a gadget.” | The closure stays put while the mass and highlights change. |
| “Can I print this yet?” | A check of the actual exported parts, with the untested assumptions called out. |

If you only want ideas, say so. If you know your printer, material or hardware dimensions, include them. Keep personal preferences and equipment lists in your project.

## The collection

| Skill | Decision it helps you make |
| --- | --- |
| [Object Studio](skills/object-studio/SKILL.md) | Where to start and which steps to skip |
| [Design brief](skills/object-brief/SKILL.md) | What the first prototype needs to prove |
| [Learn object taste](skills/object-taste/SKILL.md) | Which choices from your references to carry forward |
| [Design vocabulary](skills/object-vocabulary/SKILL.md) | What to change when something feels too sharp, busy or heavy |
| [Creative directions](skills/object-concepts/SKILL.md) | Which physical idea is worth developing |
| [Form and proportion](skills/object-form/SKILL.md) | Where to add volume and where to taper |
| [Materials and finishes](skills/object-materials/SKILL.md) | What to reveal, hide or sample |
| [Assembly and movement](skills/object-mechanisms/SKILL.md) | How parts go together and come apart |
| [Electronics integration](skills/object-electronics/SKILL.md) | Which components, connectors and clearances to reserve |
| [Lighting design](skills/object-lighting/SKILL.md) | Where the light should land and what casts a shadow |
| [Design for FDM](skills/object-print/SKILL.md) | How to split and orient a part for filament printing |
| [Interactive 3D studies](skills/object-configurator/SKILL.md) | Which choices belong in the live model |
| [Object critique](skills/object-critique/SKILL.md) | What to fix first and what to leave alone |
| [Prototype preflight](skills/object-preflight/SKILL.md) | What the exported files actually establish |

## What's included

The skills are instructions an agent reads as needed. Creating an interactive study requires a host that can write and run code. The exact design and controls vary by request.

- [playground.mjs](skills/object-configurator/assets/playground.mjs) provides a responsive browser workspace with editable presets, part swatches, orbit, zoom and reversible view changes. Bring your own renderer and geometry. A small integration example is at the top of the file.
- [loft.mjs](skills/object-configurator/assets/loft.mjs) builds indexed geometry from rings and exports binary STL without dependencies.
- [check_stl.py](skills/object-preflight/scripts/check_stl.py) checks ASCII and binary STL files using the Python standard library. Run `python3 skills/object-preflight/scripts/check_stl.py part.stl`.
- [Checks and example prompts](tests/README.md) cover the geometry, packaging and design decisions.

A clean mesh check can miss intersecting faces. Check the slice, physical fit and material limits separately. Simulated light and hardware are design aids. Verify actual components and their operating conditions before powering a prototype.

Inspired by [Emil Kowalski's collection](https://github.com/emilkowalski/skills). Built for physical objects.

[MIT](LICENSE)

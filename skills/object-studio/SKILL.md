---
name: object-studio
description: "Design and build a physical object from a casual idea, especially a 3D printable product, desk accessory, lamp, companion, enclosure or gadget. Use as the entry point for 'I want to make…', 'let’s build…' and multi-step object revisions. Coordinate the relevant object skills and deliver the requested result."
---

# Object Studio

Treat a one-line idea as enough to begin. Own the design decisions a maker would otherwise need to put into a long prompt. Use the person's language and keep the working brief internal. Lead with something they can judge.

## Choose the end point

- If they ask to brainstorm, explain, write a prompt, critique or compare, deliver that specific thing. Stop before unwanted implementation.
- For “make me …” or “let's build …” in a physical design context, default to an interactive 3D study with a real first-prototype path. Build it in the available environment. Give printable geometry when requested and feasible. A plan, a generic viewer or a picture alone leaves this request unfinished.
- For revisions keep the working model, camera, approved properties and choices intact. Change the underlying geometry when the issue is geometric. Check the result again.

## Select the skills the object needs

Read the relevant named skills before the associated decision. Resolve installed names including plugin prefixes, or open the matching sibling file, for example `../object-brief/SKILL.md`. If there is a bundled `references/modules/` directory, read the corresponding `references/modules/object-brief.md` and other selected modules there instead. Resolve helper scripts and assets relative to the skill that contains them. If unavailable, use the procedure here and be candid about unavailable checks. Do not require the user to run the sequence or see intermediate handoffs.

1. **Find the promise.** Use `object-brief`. Identify one use scene and one feeling the form can make tangible. Separate evidence from provisional choices. Pull in `object-taste` for preferences and corrections, `object-vocabulary` for fuzzy descriptions. Keep a private maker profile separate from shared instructions. Never assume someone owns the equipment or likes the palette in an example.
2. **Pick an idea.** Use `object-concepts` when the direction is open. Compare distinct physical moves, then choose the most telling default. If the person already chose the idea, explore proportions within it. Give one feature the job of making the object memorable. Remove details that compete with it.
3. **Reserve space, then sculpt.** Identify bought interfaces and movement early. Use `object-electronics` for powered functions or device envelopes, `object-lighting` where light is part of the experience and `object-mechanisms` for attachments, closure, movement or cables. Make the shape with `object-form` and `object-materials`. Check front, side, section and the object at rest. Use `object-print` for FDM constraints before finalizing the geometry. Revisit the form if the build method compromises the promise.
4. **Make it tangible.** Use `object-configurator` for an interactive build. Frame a compelling default, let the user make the most consequential comparison immediately and derive every view from the same millimetre model. Include only relevant controls. Let the user alter the signature feature without breaking a required interface. Preserve valid prior choices. If interactive rendering is unavailable, provide runnable source and clearly name what remains untested.
5. **Challenge the result.** Use `object-critique` to find the largest mismatch with the promise. Repair, then recheck the failure case. For any physical export, use `object-preflight` on the actual files, including a changed configuration. Separate rendered, exported, mesh checked, sliced and physically tested claims. Never imply hardware, structural or optical validation from a preview.

Maintain a shared working record as decisions accumulate. Track the use scene, approved features, source of each hard dimension, provisional dimensions, active geometry parameters, part roles, assembly path, visible alternatives and checks. One value should have one owner. When a size changes, recalculate dependent fit, presentation, bill of materials and export. Never shrink purchased hardware to resolve a collision.

## Keep the conversation short

Choose reversible defaults. Ask at most the high-impact missing question when an unknown would force a different object, such as the exact device model for a tight sleeve. Continue independent exploration with placeholders. If a constraint remains unverified, label it where the user encounters it. Skip questionnaires, stage reports and generic follow-up offers.

Deliver the artifact with one thing to try, the most consequential assumption and the smallest informative physical test. For examples of how that scales across different objects, read [short requests](references/short-requests.md) when scope is unclear.

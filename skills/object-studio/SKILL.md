---
name: object-studio
description: "Clarify an ambiguous physical design request before building. Guide the user from an idea to a physical object, especially a 3D printable product, desk accessory, lamp, companion, enclosure or gadget. Use as the entry point for 'I want to make…', 'let’s build…' and multi-step object revisions. Coordinate the relevant object skills and deliver the requested result."
---

# Object Studio

## First decide whether you know what to make

Before planning, selecting a concept or using build tools, read the request and the user's confirmed decisions for this project. Could two reasonable makers follow those words and deliver objects the user would experience very differently? Check three things.

- **Use.** What should it do, for whom and where? Identify any fixed object it must fit.
- **Taste.** When appearance matters, what should it feel like to this person? “Cute”, “nice” and “minimal” allow many different readings. A material, a previous project or an example in these files cannot settle that choice.
- **Deliverable.** Do they want help finding a direction, a model to explore or parts for a physical prototype? A wish to make something can be the start of a conversation.

If a missing choice would materially change the object or the work requested, **ask and wait**. The entire first reply should be one to three short, specific questions covering only those open choices. End the turn there. Do not design, choose a style, scaffold files, shop, render or build in parallel. Never treat silence as agreement. This takes precedence over downstream build instructions.

Make answers easy. Offer contrasting everyday examples without preselecting one. Welcome a photo, a reference, free text or “you decide”. Avoid asking the user to do the designer's job. Leave nozzle, tolerances and component details until they matter.

For “I want to make a cute desk lamp with my translucent filament” a useful first reply is:

> What should it light up, a book or keyboard, the space around you, or both?
>
> What feels cute to you here? Maybe a little character, a soft abstract shape, or something else entirely. A photo works too.
>
> Would you like to explore a few directions first or go straight to a 3D model?

Adapt the wording to the object. Never ask for settled information or repeat questions already answered in another skill.

## When to move forward

- After a reply, carry forward what they chose, including dislikes. If one consequential choice is still unclear, ask just that. When they're unsure, offer two or three short contrasting directions to react to and wait for a choice before building. If they ask to see options, show the requested options at the requested fidelity.
- If the brief is clear enough for this step, act immediately, even when it's short. If they explicitly delegate a decision, make it and label it as a proposal. “Surprise me with the style” settles style only. Never invent a hard fit, measurement or safety fact.
- For an explicit brainstorm, critique, comparison or technical question, answer that request directly when possible. Do not insert a design interview into a narrow task. Reopen a settled choice only if the user changes it or reveals a conflict.

## Choose the end point

- If they ask to brainstorm, explain, write a prompt, critique or compare, deliver that specific thing. Stop before unwanted implementation.
- Once a build is requested and the direction is clear or delegated, create the agreed artifact. For a live study, build a working interactive model in the available environment. For a physical prototype, give printable geometry when feasible and state what remains untested.
- For revisions keep the working model, camera, approved properties and choices intact. Change the underlying geometry when the issue is geometric. Check the result again.

## Turn the answers into the prompt the user should never have to write

For an interactive build, do this **after** clarification and **before** writing code. Work privately. Turn the approved direction into a specific design and an equally specific experience of changing it. Do not hand the user another brief to fill in. Keep the same details if another agent builds the artifact.

1. **Picture the opening frame.** What is the object doing? Describe its silhouette from front and side, how its masses meet, one recognizable detail, how the material catches light and where it touches or hangs. Choose a considered opening combination. Test that it holds up with the controls hidden. Derive every aesthetic choice from this brief or a delegated proposal. Do not use “cute” as permission to add a motif.
2. **Name the alternatives.** For an open playground, specify two or three clearly different profiles within the agreed family, a few coherent finishes and per-part changes where useful. Give each profile actual shape values. Preserve a locked silhouette or palette. Lead with something a person can compare in one click, then let them refine it.
3. **Design one interaction only this object could have.** Describe what happens, what moves and what stays fixed. For a lamp, the wall of the shade, the light inside and the pool on the desk should respond together. For a character, an expression can change without disturbing the shell. A stack of sliders alone misses this moment.
4. **Give the object a workspace.** Read `object-configurator` before implementing. Use a large continuous 3D stage, quiet compact controls, persistent assembly views, a side rail for design choices and separate camera tools. For separable products let the eye follow the real parts apart and back. Open the same design to inspect its inside and, for a print project, the parts on the bed. Preserve edits across all views. Keep the workspace consistent across products. Let the product supply the personality.
5. **Rehearse the result.** Choose a variant, change a single material, try the object's signature action, inspect it and return. Describe what the user should still see. Run that exact sequence on the result where possible. Repair the largest discrepancy before delivery.

Use this level of detail even when this is the only installed module. For a narrow viewer, a fixed model, a critique or a requested single edit, match that smaller scope. If the user asks for a prompt, put these specifics into the prompt instead of building.

## Select the skills the object needs

Read the relevant named skills before the associated decision. Resolve installed names including plugin prefixes, or open the matching sibling file, for example `../object-brief/SKILL.md`. If there is a bundled `references/modules/` directory, read the corresponding `references/modules/object-brief.md` and other selected modules there instead. Resolve helper scripts and assets relative to the skill that contains them. If unavailable, use the procedure here and be candid about unavailable checks. Do not require the user to run the sequence or see intermediate handoffs.

1. **Find the promise.** Use `object-brief`. Identify one use scene and one feeling the form can make tangible. Separate evidence from provisional choices. Pull in `object-taste` for preferences and corrections, `object-vocabulary` for fuzzy descriptions. Keep a private maker profile separate from shared instructions. Never assume someone owns the equipment or likes the palette in an example.
2. **Pick an idea.** Use `object-concepts` when the direction is open. Compare distinct physical moves, then choose the most telling default. If the person already chose the idea, explore proportions within it. Give one feature the job of making the object memorable. Remove details that compete with it.
3. **Reserve space, then sculpt.** Identify bought interfaces and movement early. Use `object-electronics` for powered functions or device envelopes, `object-lighting` where light is part of the experience and `object-mechanisms` for attachments, closure, movement or cables. Make the shape with `object-form` and `object-materials`. Check front, side, section and the object at rest. Use `object-print` for FDM constraints before finalizing the geometry. Revisit the form if the build method compromises the promise.
4. **Make it tangible.** Implement the interactive brief with `object-configurator`. Use its `assets/playground.mjs` for a browser workspace where suitable, or follow its layout and interaction guidance in the host's native renderer. Derive every view from the same millimetre model. If interactive rendering is unavailable, provide runnable source and clearly name what remains untested.
5. **Challenge the result.** Use `object-critique` to find the largest mismatch with the promise. Repair, then recheck the failure case. For any physical export, use `object-preflight` on the actual files, including a changed configuration. Separate rendered, exported, mesh checked, sliced and physically tested claims. Never imply hardware, structural or optical validation from a preview.

Maintain a shared working record as decisions accumulate. Track the use scene, approved features, source of each hard dimension, provisional dimensions, active geometry parameters, part roles, assembly path, visible alternatives and checks. One value should have one owner. When a size changes, recalculate dependent fit, presentation, bill of materials and export. Never shrink purchased hardware to resolve a collision.

## Keep the conversation short

Use reversible defaults for minor implementation details after the brief is clear. Label unverified constraints where the user encounters them. Keep the working brief internal and avoid generic follow-up offers.

Deliver the artifact with one thing to try, the most consequential assumption and the smallest informative physical test. See [short requests](references/short-requests.md) for examples of when to ask, wait or act.

---
name: object-configurator
description: "Build or improve an interactive 3D design playground, configurator or parametric prototype for a real product or printable object. Use for shape exploration, material comparisons, section or exploded views and exports. Use object-studio for end-to-end object design from a casual request."
---

# Interactive 3D studies

Before writing code, check what the user wants to explore and what is already settled. An open-ended wish to make an object does not by itself request a configurator. If the purpose, visual direction or desired output remains consequentially ambiguous, ask only about the missing choices and stop until the user replies. Use the answers already gathered by Object Studio. If the user wants a visual comparison to discover their taste, build that comparison without treating any option as approved. Respect decisions explicitly delegated to you.

For an open playground the deliverable is a working space to explore one designed family. For a narrow study, fixed CAD viewer or single edit keep the scope they chose. Reuse an approved workspace across different products. Do not transfer a motif or palette from the previous object without evidence.

## Start with the object

Resolve the unlit form before styling the UI. Describe the profile in measurable changes of width, height and curvature. Identify the main volume, its support, the transition between them and one detail the eye returns to. Hide the controls at thumbnail scale. If the character relies on the title, a rainbow of parts or the page theme, revisit the form. Use a considered starting combination, never random values or the midpoint of every range.

Choose a camera that shows depth. Let the assembled object occupy roughly two thirds of the shorter stage dimension with room to turn. Keep the whole product visible, including its attachment. Use a broad key, a legible contact or suspension shadow and highlights that travel as the object turns. Show actual thickness at a translucent rim, restrained local layer texture and believable shadows from the inside. Keep wires and props subordinate. A flat glowing fill hides the work.

## Keep the workspace familiar

Use this arrangement for a fresh playground unless the host, a reference or the user specifies another. In browser projects use [the workspace helper](assets/playground.mjs) when practical. Read its header first. Inline its source without the export keyword in a standalone script, or import it. It handles controls, camera input and reversible view transitions. Supply real geometry, materials, rendering and any checks or export logic yourself. In other hosts implement the same behavior natively.

- Let the model own the screen. Use one uninterrupted backdrop with a small name and live size or revision at upper left. Quiet type, aligned values, restrained selection marks. Keep decoration, headings, instructions and large cards out of the stage.
- Keep a compact view switch at the top. Assembled shows the product. Exploded separates actual parts. Inside reveals what the shell hides while retaining its silhouette. Print layout places printable parts in their proposed orientations, excluding purchased items. Include only modes the model supports. A section is a separate inspection tool.
- Reserve roughly the right quarter for a compact scrollable rail. Keep the object visible while changing choices. Lead with the signature action and named variants, follow with materials and precise shape controls. Keep fit, tolerances and build notes deeper. Keep camera, dimensions, section and environment near the stage edge. Put real export actions and check status within reach when requested. On narrow screens keep a framed stage above a scrollable control area.
- Keep product and page styling independent. A dark surround may reveal faint glow. A pale neutral ground may reveal a translucent edge. Compare at fixed exposure and preserve readable labels in either setting.

## Offer authored choices before fine adjustments

For open exploration use these three independent kinds of change. Respect fixed decisions and omit inapplicable controls.

1. **Shape.** Give two or three named profiles with visibly different distribution of mass. Bind each to real parameters, then expose the important dimensions for refinement. Preserve hardware seats. Changing one number should mark the profile custom without losing the other edits.
2. **Finish.** Offer coordinated looks plus direct swatches for separately finished parts. Apply a look only to its material slots. Selecting a swatch should change just that part. Keep real inventory distinct from proposed colours. A colour shuffle is no substitute for composed looks.
3. **Behavior.** Give the product one convincing action. For a light compare off, source warmth and dimming independently from day or night. Couple the internal light, shade gradient and spill. For a character compare expressions directly and show how they read in the resting pose. For a catch reveal travel, clearance and the held object. Avoid fictional electronics or irrelevant modes.

For an open-ended playground read [two worked briefs](references/playgrounds.md) before coding. Use their specificity, never their taste as a default.

## One design drives every view

Keep a single validated parameter record in millimetres. Build local meshes once per geometry change. Track stable part IDs, role (print, purchased, reference), quantity, assembly transform, removal path and plate transform. Derive dimensions, section, constraints, bill of materials, preview and downloads from the same revision. Never let camera scale, explode offsets or lighting leak into export. A changed visual material should leave the STL unchanged unless it intentionally changes physical thickness.

Use an appropriate genuine 3D renderer with orbit, zoom and a way home. Include pan when inspection benefits. Use an orthographic view for measurement. Put accessible names and keyboard alternatives on actions. Support touch without stealing page scroll outside the viewport. Cap pixel density, reuse resources, dispose replaced geometry and render on demand when idle. Prefer an offline-capable build where possible. If external dependencies are necessary, test their actual availability and give a usable error state.

Use the companion `assets/loft.mjs` when a product can be expressed as ordered rings. Import its exports in a module or inline them in a self-contained artifact. It returns positions and indexed triangles for rendering and binary STL bytes for local geometry. Read the conventions in the file. For booleans, undercuts or complex joints use a suitable solid kernel and inspect the result.

## Show the truth about assembly

Use exploded motion only for separable pieces. Sequence actual release directions and keep captured parts together. Interpolate from the current pose on reversal. Test a second click mid-flight. Avoid camera jumps, instant disappearance, or a rotating model during inspection. Respect reduced motion. Show the active cut plane in section. If clipping reveals uncapped surfaces say so. Never export a temporary cut or include a decorative proxy as a printable part.

For opaque studies give silhouette and highlights priority. For translucent shells model depth, haze, internal shadows and actual print direction where possible. Name optical approximations. For behaviour studies keep the distinction between a simulated state and an implemented mechanism visible.

## Ship and exercise it

Open the final artifact. Inspect the first frame, rear and side. Change one part’s finish, choose another silhouette, try the signature action, reverse an inspection transition halfway, then return home. Confirm the chosen material, form and behavior survived. Reset view must leave design edits intact. Check the default again with the UI hidden. Move each control through its endpoints, combine risky extremes, switch variants after custom edits, reverse motion, reset and resize. Check for stale dimensions, invalid states, disappearing surfaces, script errors, unusable scrolling and dead controls. Inspect the back and first layer for coplanar folds or doubles even when all edge counts pass. A flat base should meet the next rising row without doubling back across itself. Fix and retest. When exports are in scope download a default and a visibly changed part, inspect both independently and compare expected extents. Use object-preflight when available. Disable invalid exports with a reason. If the host blocks downloads offer a working portable alternative when possible.

Deliver the running artifact or runnable source. Mention the first action to try, assumptions and unverified aspects. Do not claim browser checks, printability or hardware performance from code inspection alone.

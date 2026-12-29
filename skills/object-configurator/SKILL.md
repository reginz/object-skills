---
name: object-configurator
description: "Build or improve an interactive, parametric 3D prototype for a real product or printable object. Use for shape exploration, material comparisons, section or exploded views and exports. Use object-studio for end-to-end object design from a casual request."
---

# Interactive 3D studies

Before writing code, check what the user wants to explore and what is already settled. An open-ended wish to make an object does not by itself request a configurator. If the purpose, visual direction or desired output remains consequentially ambiguous, ask only about the missing choices and stop until the user replies. Use the answers already gathered by Object Studio. If the user wants a visual comparison to discover their taste, build that comparison without treating any option as approved. Respect decisions explicitly delegated to you.

Once a model is in scope and its direction is clear, build it in the requested environment. Open on the best assembled view. Derive the interface from this object's unanswered question. Leave out a feature unless it helps someone choose, understand, test or make the object.

## Compose the first ten seconds

1. Make the object the largest element on a quiet ground with a convincing contact shadow. Select an angle that reveals the front **and** the depth. Ensure a small phone viewport can still frame the full object. Use a scale cue or dimension on demand. Avoid a marketing page, introductory modal or empty canvas.
2. Put one consequential action within reach. A charm can turn from sleepy to alert, a light can reveal a hidden rib, a clasp can close around a cable. Keep the off or resting view strong. Show a real physical change before a panel of numbers.
3. Offer the shortest path to a useful comparison. Keep camera and unrelated decisions fixed when switching a preset. Preserve the last good state and make reset easy. Let people compare silhouettes, then edit the few parameters responsible for them. Keep mechanical adjustments and precise units available one layer deeper.

## One design drives every view

Keep a single validated parameter record in millimetres. Build local meshes once per geometry change. Track stable part IDs, role (print, purchased, reference), quantity, assembly transform, removal path and plate transform. Derive dimensions, section, constraints, bill of materials, preview and downloads from the same revision. Never let camera scale, explode offsets or lighting leak into export. A changed visual material should leave the STL unchanged unless it intentionally changes physical thickness.

Use an appropriate genuine 3D renderer with orbit, zoom and a way home. Include pan when inspection benefits. Use an orthographic view for measurement. Put accessible names and keyboard alternatives on actions. Support touch without stealing page scroll outside the viewport. Cap pixel density, reuse resources, dispose replaced geometry and render on demand when idle. Prefer an offline-capable build where possible. If external dependencies are necessary, test their actual availability and give a usable error state.

Use the companion `assets/loft.mjs` when a product can be expressed as ordered rings. Import its exports in a module or inline them in a self-contained artifact. It returns positions and indexed triangles for rendering and binary STL bytes for local geometry. Read the conventions in the file. For booleans, undercuts or complex joints use a suitable solid kernel and inspect the result.

## Show the truth about assembly

Use exploded motion only for separable pieces. Sequence actual release directions and keep captured parts together. Interpolate from the current pose on reversal. Test a second click mid-flight. Avoid camera jumps, instant disappearance, or a rotating model during inspection. Respect reduced motion. Show the active cut plane in section. If clipping reveals uncapped surfaces say so. Never export a temporary cut or include a decorative proxy as a printable part.

For opaque studies give silhouette and highlights priority. For translucent shells model depth, haze, internal shadows and actual print direction where possible. Name optical approximations. For behaviour studies keep the distinction between a simulated state and an implemented mechanism visible.

## Ship and exercise it

Open the final artifact. Inspect the first frame, rear and side. Move each control through its endpoints, combine risky extremes, switch variants after custom edits, reverse motion, reset and resize. Check for stale dimensions, invalid states, disappearing surfaces, script errors, unusable scrolling and dead controls. Inspect the back and first layer for coplanar folds or doubles even when all edge counts pass. A flat base should meet the next rising row without doubling back across itself. Fix and retest. Download a default and a visibly changed part, inspect both independently and compare expected extents. Use object-preflight when available. Disable invalid exports with a reason. If the host blocks downloads offer a working portable alternative when possible.

Deliver the running artifact or runnable source. Mention the first action to try, assumptions and unverified aspects. Do not claim browser checks, printability or hardware performance from code inspection alone.

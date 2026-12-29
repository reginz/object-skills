---
name: object-materials
description: "Choose physical materials and finishes, render translucent or opaque 3D prints, diagnose differences between previews and printed objects, and plan material swatches. Use for CMF, filament colours, texture or 'this looks like glass'."
---

# Materials and finishes

Separate the visual target, the manufacturing process and the exact stock available. Confirm spool identity, finish and role when evidence exists. Do not infer translucency from a colour name or invent a purchase. Separate source-backed choices, on-hand options and visual experiments.

## Design the material in section

Ask what should be legible through the body at the normal viewing distance. Decide between a sharp internal outline, a soft suggestion and no visible innards. Place a dark test mark behind a swatch at the intended depth. More distance changes a blurred silhouette. A rib touching a luminous wall can create a hard stripe.

For coloured translucent FDM, give the material a real thickness. In a compatible renderer separate transmission, absorption through depth, surface roughness and scattering. Let thick edges take more colour. Preserve a broad moving highlight and a muted internal shadow. Avoid a uniform opacity slider as the main solution. If the renderer only supports alpha, identify the approximation and check sorting from behind. Never claim measured transmittance from a visual match.

Orient fine layer detail by the part's print axis in local coordinates, then rotate it with the assembly. Use the actual layer pitch for close-ups and filter it away at a distance. Avoid glitter, huge ribs or thick white outlines to announce a print. Keep gloss, tint and haze independently adjustable only where they inform a real choice.

For opaque objects compare a broad highlight across the shape and a contact patch after handling. For metallic accents distinguish real hardware from metallic filament, paint and plated finishes. A bright grey material alone does not establish a reflective metal.

## Make one fair comparison

Keep the same camera, scale, exposure, background, geometry and direction of light. Compare a restrained default with one deliberate departure. Assign each finish a job, such as a hazy body to hide wiring, an opaque mask for readable eyes or a bright ring to mark the attachment. Preserve contrast in the off state and on a light and dark background. Reject a colourway that requires an unavailable finish unless labelled as a proposal.

## Print a witness

Use a small curved slice from the actual design with a few adjacent, slicer-realizable perimeter counts. Hold filament, print axis, temperature, layer height and seam placement fixed. Label samples on a tab outside the viewing area. Include a real rib, dark insert or hardware shadow if central to the decision. Compare unlit and backlit in the same conditions. Choose the thinnest sample that meets the visual target **and** the part's structural constraints. Confirm any temperature, contact or exposure limits against the exact material and use case.

**Check** — Name what changes in the render, what changes in manufacture and what can only be learned from the sample.

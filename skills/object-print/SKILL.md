---
name: object-print
description: "Design or adapt physical parts for filament printing. Use for build volume, nozzle and wall choices, overhangs, part splits, layer direction, fit coupons or reducing support marks before export."
---

# Design for FDM

Protect the surface people notice first. Mark it on the assembled object before choosing a print orientation. Record bed limits, usable area, nozzle, actual slicer line width, layer height, material and fit calibration. Use supplied values only for that setup. If absent, keep the profile provisional and avoid claims about fit or strength.

## Compare at least two arrangements

1. Place the part on its largest stable face. Then try the orientation that best protects the hero surface or load path. Compare adhesion, unsupported islands, bridge spans, visible seams, accessible support removal and how layers cross the weakest neck.
2. Draw the layer sequence through the worst section. A new perimeter needs support from below. For a straight slope at angle a above the bed, horizontal shift per layer of height h is h/tan(a). Compare with local line width and verify actual paths in the slicer. Shallow domes can fail near their crown even if the sides look easy. Do not certify a universal overhang angle.
3. If neither orientation works, split at a natural widest section or useful service seam. Put the joint where it can be assembled, inspected and cleaned. Account for its shadow in translucent parts. A support trapped in a sealed cavity is a redesign signal.
4. Fit each oriented bounding box including brim, purge or tool exclusion areas and actual height to the machine. Check the packed plate separately. Keep interfaces full size when splitting an oversized object.

## Design paths, then verify them

Use perimeter count times planned line width as a starting wall estimate. For example, three 0.45 mm lines suggest roughly 1.35 mm before overlap and variable-width adjustments. Inspect real paths at valleys, tips, thin ribs and holes. Do not equate nozzle diameter with line width. Flag hidden infill shadows in translucent shells. Keep optical faces away from support scars where possible. Reserve vase mode for a compatible continuous open contour.

Relieve first-layer interference on mating edges where needed. Give a trial range for the actual printer, material and joint geometry, separate radial from diametral gaps and measure printed holes and pins independently. Test a small part in the intended orientation. Do not infer strength from wall count alone.

## Examples

For a hanging star, compare two halves printed rim-down against an upright whole body. Look for a failing roof over the hollow centre, weak ring root, inaccessible supports or a visible middle line. For a shade, compare an open-ended profile against a closed crown with a separately seated cap. For clips, examine whether opening the clip peels layers apart.

**Check** — For each piece provide the build face, print axis, relevant slicer check, tradeoff and a small verification print. Distinguish predicted needs from observed slice results. Hand exported meshes to object-preflight.

---
name: object-preflight
description: "Check exported STLs, print packages, slicer evidence and assembly readiness before prototyping physical objects. Use for “can I print this yet?”, mesh audits or preparing a handoff."
---

# Prototype preflight

Start from the actual files the maker will open. Give a verdict per part and a next action. A successful render proves very little about the exported solid.

## Trace the download

Record units, revision, preset and changed parameters. Trigger a real download from the final interface when available. Extract the archive, reconcile names and quantities against the exploded view and open at least one exported part in an independent reader. Compare the default with one altered export. If the screen changes but dimensions in the file don't, block the export claim. Check that display transforms, helper planes, light sources, hardware and cutaway clipping did not enter the mesh.

## Inspect each file

Run `python3 scripts/check_stl.py part.stl` for STL files. Treat the reported extents as mm only after confirming the export convention. Look for open edges, degeneracy, inconsistent winding, unexpected disconnected shells and wrong scale. Inspect flagged components individually. A sealed internal cavity can have its own boundary. Even a clean report can hide self-intersections, coincident volumes, the wrong hole diameter or an impossible assembly. Check these separately using sections and a mesh or CAD tool. Never silently remesh or rescale a design to make it pass.

## Gate each claim on evidence

1. **Preview** — identify what was actually rendered and what is simulated.
2. **Mesh checked** — attach the observed dimensions and checks for the exact files. Flag every untested file.
3. **Sliced** — require the actual machine and material profile. Scrub layers at thin tips, roofs, sockets and first contact. Record missing paths, islands, support access, build area and seam location. Give time and filament estimates only from a named profile.
4. **Fit tested** — require the physical result of the relevant coupon or assembly. Distinguish a mating fit from strength, optical, endurance and electrical or thermal testing. Never promote one to another.

## Choose the cheapest informative next print

For a hanging charm, print the loop root and adjacent closing seam with the real ring path. For a light, print a curved sector including the mount and two wall variants before the whole diffuser. For a device sleeve, try an end collar at the widest connector. Give pass and fail observations and the one parameter to adjust.

Return a compact checklist of pieces with quantities, orientation, hardware, ordered assembly and removal steps, remaining blockers and evidence. If only a concept exists, name exactly what is missing and continue with a test plan. Do not invent a pass.

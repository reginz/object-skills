---
name: object-electronics
description: "Plan component selection, sourcing, board fit, controls, wiring, power and servicing in a physical product. Use for enclosures, active companions or lighting modules. Keep passive studies passive unless behaviour is essential."
---

# Electronics integration

Start from the interaction that needs power. State the smallest physical output, input, duty cycle and power source that demonstrate it. Remove optional radios, displays and batteries from a first build unless the task needs them. Keep essential behaviour intact. If the goal is just a charm, a removable passive insert can test the face before choosing electronics.

## Establish evidence before freezing geometry

Prefer the exact manufacturer's drawing, datasheet and integration guide for the actual revision. Verify region and stock separately when sourcing. Cite each link beside what it establishes. Record model, quantity, board or module dimensions, protrusions, mounting datums, electrical limits, connector type and service direction. Keep sourced values, user measurements and assumptions distinct. Never use a chip package size for its breakout board or assume two boards with matching names have the same ports.

When the part is unknown, make a replaceable envelope with explicit provisional numbers. Show it as a ghost in the internal view. Label every size-dependent export provisional. Ask for the specific measurement that would release the constraint. Keep unverified parts out of order-ready lists.

## Lay out a working assembly

1. Place exposed surfaces and connectors against the real shell. Align the visible opening to the active area. Check the surrounding mask at an oblique angle, button travel, actuator reach and seating thickness.
2. Add clearance volumes for the plug body, insertion path, cable bend, fasteners, fingers and removal. Check the largest cross-section on the way in. A port can line up perfectly yet be unusable behind a thick wall.
3. Trace power from source through conversion and protection to each load. Check voltage compatibility, polarity, simultaneous peak and sustained demand, startup, cable and connector limits against documented ratings. Keep estimates distinct from measurements. Where power conversion matters, account for efficiency and check each rail. Avoid equating different voltages by summing currents across rails.
4. Read the manufacturer's thermal and enclosure restrictions. Keep required cooling surfaces and vents clear. Check interactions with adjacent plastic, conductive details and sensitive parts. Unknowns remain blockers for energizing the build, while passive geometry work may continue.

For a first powered prototype prefer intact documented low-voltage modules with their intended supply and controls. Keep mains outside printed prototypes. For battery projects require verified cell, charger, protection and enclosure compatibility before recommending integration. Do not prescribe charging or operating limits from visual similarity. Consult authoritative current guidance for consequential safety decisions.

## Hand off

Give a minimal bill of materials, connection overview, assembly order, expected behaviour and evidence gaps. Separate a simulated blink from a wired prototype and a nominal envelope from a verified fit.

**Check** — Remove the first component likely to fail on paper. If that means cutting a wire, disturbing an unrelated fragile part or destroying the enclosure, redesign access or disclose the compromise.

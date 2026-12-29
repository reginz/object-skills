#!/usr/bin/env python3
"""Read-only STL preflight. Exit 1 for invalid files or failed checks."""
import argparse
import math
from pathlib import Path
import struct


def vector(fields):
    xyz = tuple(map(float, fields))
    if len(xyz) != 3 or not all(map(math.isfinite, xyz)):
        raise ValueError("expected three finite coordinates")
    return xyz


def ascii_faces(stream):
    # Accept multiple named solids, but reject partial or malformed facets.
    state = "solid"
    for number, line in enumerate(stream, 1):
        words = line.decode("utf-8-sig").lower().split()
        if not words:
            continue
        if state == "solid" and words[0] == "solid":
            state = "facet"
        elif state == "facet" and words[0] == "endsolid":
            state = "solid"
        elif state == "facet" and words[:2] == ["facet", "normal"]:
            vector(words[2:])
            state = "outer loop"
        elif state == "outer loop" and words == ["outer", "loop"]:
            face = []
            state = "vertex"
        elif state == "vertex" and words[0] == "vertex":
            face.append(vector(words[1:]))
            if len(face) == 3:
                state = "endloop"
        elif state == "endloop" and words == ["endloop"]:
            state = "endfacet"
        elif state == "endfacet" and words == ["endfacet"]:
            yield face
            state = "facet"
        else:
            raise ValueError(f"line {number}: expected {state}")
    if state != "solid":
        raise ValueError("incomplete ASCII solid")


def faces(stream):
    # Binary headers can start with 'solid'. Check the record count first.
    size = stream.seek(0, 2)
    stream.seek(0)
    header = stream.read(84)
    record = struct.Struct("<12fH")
    if len(header) == 84:
        count, = struct.unpack_from("<I", header, 80)
        expected = 84 + record.size * count
        if size == expected:
            for _ in range(count):
                values = record.unpack(stream.read(record.size))
                yield [vector(values[i:i+3]) for i in (3, 6, 9)]
            return
        if b"\x00" in header:
            raise ValueError(f"binary length mismatch, expected {expected} bytes, got {size}")
    stream.seek(0)
    yield from ascii_faces(stream)


def subtract(a, b):
    return tuple(x - y for x, y in zip(a, b))


def cross(a, b):
    x, y, z = a
    u, v, w = b
    return y*w - z*v, z*u - x*w, x*v - y*u


def inspect(stream):
    vertices = {}
    edges = {}
    parent = []
    volumes = []
    degenerate = 0

    def root(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    for i, (a, b, c) in enumerate(faces(stream)):
        if i == 0:
            origin = a
        parent.append(i)
        normal = cross(subtract(b, a), subtract(c, a))
        degenerate += not any(normal)
        volumes.append(sum(x*y for x, y in zip(subtract(a, origin), normal)) / 6)
        p, q, r = (vertices.setdefault(v, len(vertices)) for v in (a, b, c))
        for u, v in ((p, q), (q, r), (r, p)):
            key = min(u, v), max(u, v)
            first, count, balance = edges.get(key, (i, 0, 0))
            parent[root(i)] = root(first)
            edges[key] = first, count + 1, balance + (1 if u < v else -1)

    if not vertices:
        raise ValueError("no triangles")
    extent = [max(p[i] for p in vertices) - min(p[i] for p in vertices) for i in range(3)]
    volume = math.fsum(volumes)
    if not all(map(math.isfinite, [*extent, volume])):
        raise ValueError("coordinate range exceeds numeric limits")

    boundary = nonmanifold = winding = 0
    for _, count, balance in edges.values():
        boundary += count == 1
        nonmanifold += count > 2
        winding += count == 2 and balance != 0
    components = sum(i == p for i, p in enumerate(parent))
    print(f"  {len(parent)} triangles, {len(vertices)} vertices, "
          f"{components} edge-connected component{'s' if components != 1 else ''}")
    print("  XYZ extents:", " × ".join(f"{d:.8g}" for d in extent), "file units")
    print(f"  open edges={boundary}, non-manifold edges={nonmanifold}, "
          f"winding conflicts={winding}, zero-area faces={degenerate}")
    invalid = bool(boundary or nonmanifold or winding or degenerate)
    print(f"  signed volume={volume:.8g} cubic file units" + (" (unreliable)" if invalid else ""))
    if components > 1:
        print("  REVIEW each shell and its orientation. Cavities can have separate boundaries.")
    if not invalid and volume <= 0:
        print("  Nonpositive signed volume. Check for inverted or collapsed geometry.")
    return not invalid and volume > 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path)
    failed = False
    for path in parser.parse_args().files:
        print(f"{path}:")
        try:
            with path.open("rb") as stream:
                ok = inspect(stream)
            print("  PASS basic edge and volume checks" if ok else "  FAIL mesh checks")
        except (OSError, ValueError, OverflowError, struct.error) as error:
            print(f"  ERROR invalid or unreadable STL: {error}")
            ok = False
        failed |= not ok
    print("Exact vertex matching only. STL has no fixed units. Checks do not establish "
          "vertex manifoldness, absence of intersections or overlaps, fit, or printability.")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())

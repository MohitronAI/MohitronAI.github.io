import type { DesktopIconId, Project } from "@/lib/data";

type Glyph = "work" | "about" | "services" | "journal" | "contact" | "cv";

const bitmaps: Record<Glyph, string[]> = {
  work: [
    "................",
    "..bbb...........",
    ".bdddbbbbbbbbb..",
    ".bdddddddddddb..",
    ".bdbbbbbbbbbdb..",
    ".bdb.......bdb..",
    ".bdb.bbbbb.bdb..",
    ".bdb.b...b.bdb..",
    ".bdb.bbbbb.bdb..",
    ".bdb.......bdb..",
    ".bdbbbbbbbbbdb..",
    ".bdddddddddddb..",
    "..bbbbbbbbbbbb..",
    "................",
    "................",
    "................",
  ],
  about: [
    ".....bbbb.......",
    "....bbbbbb......",
    "....bddddb......",
    ".....bbbb.......",
    "...bbbbbbbb.....",
    "..bbddddddbb....",
    "..bdd......db...",
    "..bbddddddbb....",
    "...bbbbbbbb.....",
    "...bdb....db....",
    "...bdb....db....",
    "...bdb....db....",
    "...bbb....bbb...",
    "................",
    "................",
    "................",
  ],
  services: [
    "......bb........",
    ".....bbbb.......",
    "..b..bddb..b....",
    "...bbddddbb.....",
    "...bdd..ddb.....",
    ".bbbdd..ddbbb...",
    ".bdbbb..bbbdb...",
    "..bbbb..bbbb....",
    "...bb....bb.....",
    "....bb..bb......",
    ".....bbbb.......",
    "......bb........",
    "................",
    "................",
    "................",
    "................",
  ],
  journal: [
    "...bbbbbbbbbb...",
    "..bddddddddddb..",
    "..bd.bbbbb..db..",
    "..bd.b...b..db..",
    "..bd.bbbbb..db..",
    "..bd........db..",
    "..bd.bbbbb..db..",
    "..bd.b...b..db..",
    "..bd.bbbbb..db..",
    "..bddddddddddb..",
    "...bbbbbbbbbb...",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  contact: [
    "................",
    "..bbbbbbbbbbbb..",
    "..bddddddddddb..",
    "..bd.bb..bb.db..",
    "..bdb..bb..bdb..",
    "..bd........db..",
    "..bdbbbbbbbdb...",
    "..bddddddddddb..",
    "..bbbbbbbbbbbb..",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  cv: [
    "....bbbbbbbb....",
    "...bddddddddb...",
    "...bd.bbbb.db...",
    "...bd.b..b.db...",
    "...bddddddddb...",
    "...bd.bbbb.db...",
    "...bd......db...",
    "...bd.bbbb.db...",
    "...bd......db...",
    "...bd.bbbb.db...",
    "...bddddddddb...",
    "....bbbbbbbb....",
    "................",
    "................",
    "................",
    "................",
  ],
};

export function PixelIcon({ name, className }: { name: Glyph; className?: string }) {
  const rows = bitmaps[name];
  const dim: Array<[number, number]> = [];
  const bright: Array<[number, number]> = [];
  rows.forEach((raw, y) => {
    const row = raw.padEnd(16, ".").slice(0, 16);
    for (let x = 0; x < 16; x++) {
      if (row[x] === "b") bright.push([x, y]);
      else if (row[x] === "d") dim.push([x, y]);
    }
  });
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor" opacity="0.32">
        {dim.map(([x, y], i) => (
          <rect key={`d${i}`} x={x} y={y} width="1.02" height="1.02" />
        ))}
      </g>
      <g fill="currentColor">
        {bright.map(([x, y], i) => (
          <rect key={`b${i}`} x={x} y={y} width="1.02" height="1.02" />
        ))}
      </g>
    </svg>
  );
}

export function DesktopGlyph({ id, className }: { id: DesktopIconId; className?: string }) {
  return <PixelIcon name={id} className={className ?? "glyph"} />;
}

export function ProjectGlyph({ glyph }: { glyph: Project["glyph"] }) {
  if (glyph === "agreement") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <g fill="currentColor" opacity="0.28">
          <rect x="3" y="1" width="10" height="14" />
        </g>
        <g fill="currentColor">
          <rect x="3" y="1" width="8" height="1" />
          <rect x="11" y="2" width="2" height="2" />
          <rect x="4" y="4" width="6" height="1" />
          <rect x="4" y="6" width="8" height="1" />
          <rect x="4" y="8" width="5" height="1" />
          <rect x="4" y="11" width="2" height="1" />
          <rect x="6" y="10" width="1" height="2" />
          <rect x="7" y="11" width="1" height="1" />
          <rect x="8" y="10" width="1" height="2" />
          <rect x="10" y="11" width="2" height="1" />
          <rect x="3" y="14" width="10" height="1" />
        </g>
      </svg>
    );
  }
  if (glyph === "vision") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <g fill="currentColor" opacity="0.28">
          <rect x="1" y="5" width="14" height="6" />
        </g>
        <g fill="currentColor">
          <rect x="2" y="5" width="12" height="1" />
          <rect x="1" y="6" width="1" height="4" />
          <rect x="14" y="6" width="1" height="4" />
          <rect x="2" y="10" width="12" height="1" />
          <rect x="5" y="6" width="6" height="4" />
          <rect x="7" y="7" width="2" height="2" />
          <rect x="5" y="2" width="1" height="2" />
          <rect x="10" y="2" width="1" height="2" />
          <rect x="7" y="12" width="2" height="2" />
        </g>
      </svg>
    );
  }
  if (glyph === "green") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <g fill="currentColor" opacity="0.28">
          <rect x="3" y="2" width="10" height="12" />
        </g>
        <g fill="currentColor">
          <rect x="8" y="3" width="2" height="7" />
          <rect x="9" y="10" width="1" height="3" />
          <rect x="5" y="4" width="3" height="2" />
          <rect x="4" y="6" width="4" height="2" />
          <rect x="10" y="5" width="3" height="2" />
          <rect x="9" y="7" width="3" height="2" />
          <rect x="3" y="13" width="10" height="1" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor" opacity="0.28">
        <rect x="2" y="2" width="12" height="12" />
      </g>
      <g fill="currentColor">
        <rect x="2" y="2" width="12" height="1" />
        <rect x="2" y="13" width="12" height="1" />
        <rect x="2" y="3" width="1" height="10" />
        <rect x="13" y="3" width="1" height="10" />
        <rect x="7" y="5" width="2" height="2" />
        <rect x="6" y="7" width="3" height="1" />
        <rect x="7" y="8" width="2" height="2" />
        <rect x="7" y="11" width="2" height="1" />
      </g>
    </svg>
  );
}

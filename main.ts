import * as fs from "node:fs";
import * as path from "node:path";

// Doppio poster generator — pure Node, standard library only, fully deterministic.
// Builds an original 1080x1350 poster (SVG) for Doppio, the AI note taker for
// meetings, classes and calls. Writes poster.svg into MAKEFUN_OUTPUT_DIR
// (the grader sets it to /output) or ./output when run locally.
// Run:  node main.ts            (or: MAKEFUN_OUTPUT_DIR=. node main.ts)

const WIDTH = 1080;
const HEIGHT = 1350;

const INK = "#FFF6EE"; // cream
const PEACH = "#FFB59E"; // soft peach
const CORAL = "#FF6B4A"; // coral accent
const PLUM_DARK = "#221334";
const PLUM_MID = "#3A1F4D";
const PLUM_DEEP = "#57204A";
const MUTED = "#C9B8D6"; // lavender grey

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function chip(x: number, y: number, w: number, label: string): string {
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="56" rx="28" fill="#FFFFFF" fill-opacity="0.10" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.5"/>` +
    `<text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="${INK}">${esc(label)}</text>`
  );
}

function waveBars(x0: number, yBase: number, heights: number[]): string {
  const parts: string[] = [];
  heights.forEach((h, i) => {
    const x = x0 + i * 26;
    parts.push(
      `<rect x="${x}" y="${yBase - h}" width="12" height="${h}" rx="6" fill="${i % 3 === 0 ? CORAL : PEACH}" fill-opacity="${i % 3 === 0 ? "0.95" : "0.65"}"/>`,
    );
  });
  return parts.join("");
}

function buildPoster(): string {
  const transcript: Array<[string, string, string]> = [
    ["ANA", "#FFB59E", "Let's ship the onboarding flow on Friday."],
    ["BEN", "#9FD8FF", "Agreed — I'll own the checklist and the demo."],
    ["ANA", "#FFB59E", "And the pricing page goes live next week."],
  ];
  const lines = transcript
    .map(([who, color, text], i) => {
      const y = 640 + i * 62;
      return (
        `<circle cx="150" cy="${y - 8}" r="17" fill="${color}" fill-opacity="0.9"/>` +
        `<text x="150" y="${y - 3}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="#221334">${who[0]}</text>` +
        `<text x="182" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="700" fill="${INK}">${who}</text>` +
        `<text x="182" y="${y + 26}" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="${MUTED}">${esc(text)}</text>`
      );
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${PLUM_DARK}"/>
<stop offset="0.55" stop-color="${PLUM_MID}"/>
<stop offset="1" stop-color="${PLUM_DEEP}"/>
</linearGradient>
<linearGradient id="card" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.14"/>
<stop offset="1" stop-color="#FFFFFF" stop-opacity="0.06"/>
</linearGradient>
</defs>
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
<circle cx="980" cy="120" r="180" fill="${CORAL}" fill-opacity="0.12"/>
<circle cx="80" cy="1240" r="220" fill="${PEACH}" fill-opacity="0.10"/>
<circle cx="1020" cy="700" r="120" fill="#FFFFFF" fill-opacity="0.05"/>

<rect x="290" y="64" width="500" height="52" rx="26" fill="#FFFFFF" fill-opacity="0.10" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.5"/>
<text x="540" y="98" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="${INK}">AI NOTE TAKER</text>

<svg x="210" y="150" width="660" height="200" viewBox="0 0 330 100"><defs><clipPath id="y"><circle cx="42" cy="46" r="26"/></clipPath></defs><circle cx="42" cy="46" r="26" fill="#F3EEE9"/><circle cx="62" cy="58" r="22" fill="#F0664A"/><circle cx="62" cy="58" r="22" fill="#F4A47E" clip-path="url(#y)"/><text x="100" y="68" font-family="Outfit" font-weight="700" font-size="50" fill="#F3EEE9">Dop<tspan fill="#F0664A">p</tspan>io</text></svg>
<text x="540" y="372" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700" fill="${PEACH}">Every word. Captured.</text>
<text x="540" y="428" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${MUTED}">Transcribes &amp; summarises in 60+ languages —</text>
<text x="540" y="466" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${MUTED}">even when speakers switch mid-sentence.</text>

<rect x="90" y="520" width="900" height="440" rx="28" fill="url(#card)" stroke="${INK}" stroke-opacity="0.28" stroke-width="1.5"/>
<circle cx="140" cy="566" r="9" fill="${CORAL}"/>
<circle cx="170" cy="566" r="9" fill="${PEACH}"/>
<circle cx="200" cy="566" r="9" fill="#9FD8FF"/>
<text x="232" y="575" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="${INK}">Team standup — live notes</text>
<text x="950" y="575" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="${MUTED}">EN + BN</text>
${lines}
<line x1="130" y1="824" x2="950" y2="824" stroke="${INK}" stroke-opacity="0.20" stroke-width="1.5"/>
<text x="130" y="862" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="2" fill="${PEACH}">SUMMARY &amp; ACTION ITEMS</text>
<path d="M132 886 l6 7 l11 -13" stroke="${PEACH}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="156" y="892" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="${INK}">Ben owns the checklist and the demo</text>
<path d="M132 916 l6 7 l11 -13" stroke="${PEACH}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="156" y="922" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="${INK}">Pricing page goes live next week</text>

${waveBars(120, 1010, [13, 26, 18, 35, 23, 40, 29, 44, 24, 36, 17, 30, 20, 37, 16, 28, 19, 34, 14, 25])}
${chip(120, 1052, 236, "60+ languages")}
${chip(372, 1052, 210, "No bot joins")}
${chip(598, 1052, 240, "Audio never kept")}
${chip(120, 1124, 300, "Summary right after")}
${chip(436, 1124, 260, "Speaker labels")}
${chip(712, 1124, 248, "Ask Doppio")}

<text x="277" y="1240" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700" fill="${INK}">Try free - </text>
<text x="485" y="1240" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700" fill="${CORAL}">heydoppio.com</text>
<text x="540" y="1286" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="${MUTED}">2 hours a month free. No card. No bot in your meeting.</text>
</svg>
`;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  fs.mkdirSync(outDir, { recursive: true });
  const svg = buildPoster();
  const outFile = path.join(outDir, "poster.svg");
  fs.writeFileSync(outFile, svg, "utf8");
  console.log(`wrote ${outFile} (${svg.length} bytes, ${WIDTH}x${HEIGHT})`);
}

main();

// Genera styles/tokens.css a partir de styles/tokens.source.json (copia de tokens.json del design system).
// No edites tokens.css a mano: ejecuta `npm run tokens`.
import { readFileSync, writeFileSync } from "node:fs";

const t = JSON.parse(readFileSync(new URL("../styles/tokens.source.json", import.meta.url), "utf8"));
const root = [];
const theme = [];

for (const c of t.color.tokens) {
  const v = c.value.replace(/^\{(.+)\}$/, "var(--$1)");
  root.push(`  --${c.name}: ${v};`);
  theme.push(`  --color-${c.name}: var(--${c.name});`);
}
for (const s of t.spacing.tokens) {
  root.push(`  --${s.name}: ${s.value};`);
  theme.push(`  --spacing-${s.name}: var(--${s.name});`);
}
for (const r of t.radius.tokens) {
  root.push(`  --${r.name}: ${r.value};`);
  theme.push(`  --${r.name.replace("radius-", "radius-")}: var(--${r.name});`);
}
for (const s of t.shadow.tokens) {
  root.push(`  --${s.name}: ${s.value};`);
  theme.push(`  --${s.name}: var(--${s.name});`);
}
for (const s of t.stroke.tokens) root.push(`  --${s.name}: ${s.value};`);
// Las familias usan las variables que define next/font en <html> (--font-fraunces, --font-geist, --font-geist-mono).
const fallbacks = { serif: '"Iowan Old Style", Georgia, serif', sans: '"Helvetica Neue", Arial, sans-serif', mono: '"SF Mono", Menlo, monospace' };
const fontVar = { serif: "--font-fraunces", sans: "--font-geist", mono: "--font-geist-mono" };
for (const k of Object.keys(t.type.families)) root.push(`  --ff-${k}: var(${fontVar[k]}), ${fallbacks[k]};`);

// Estilos tipográficos como clases utilitarias (.t-display-xl, .t-body…)
const classes = [];
for (const g of t.type.groups) {
  for (const s of g.styles) {
    const fam = s.family ?? g.family;
    const lines = [
      `  font-family: var(--ff-${fam});`,
      `  font-size: ${s.fontSize};`,
      `  line-height: ${s.lineHeight};`,
      `  font-weight: ${s.fontWeight};`,
    ];
    if (s.letterSpacing) lines.push(`  letter-spacing: ${s.letterSpacing};`);
    if (fam === "serif") lines.push(`  font-variation-settings: "SOFT" 40, "WONK" 0;`, `  text-wrap: balance;`);
    if (s.name === "label") lines.push(`  text-transform: uppercase;`);
    classes.push(`.t-${s.name} {\n${lines.join("\n")}\n}`);
  }
}

const css = `/* GENERADO por scripts/build-tokens.mjs desde styles/tokens.source.json. No editar a mano. */
:root {
${root.join("\n")}
}

@theme inline {
${theme.join("\n")}
  --font-serif: var(--ff-serif);
  --font-sans: var(--ff-sans);
  --font-mono: var(--ff-mono);
}

${classes.join("\n\n")}
`;
writeFileSync(new URL("../styles/tokens.css", import.meta.url), css);
console.log("styles/tokens.css generado");

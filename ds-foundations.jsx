// ds-foundations.jsx: Foundations tab: color, type, spacing, motion

const COLOR_GROUPS = [
  {
    title: "Surfaces", label: "Background hierarchy",
    tokens: [
      { name: "--bg",        value: "#070a14", note: "Page background" },
      { name: "--bg-soft",   value: "#0c1222", note: "Sub-surface, footer" },
      { name: "--surface",   value: "#111a2e", note: "Card, panel" },
      { name: "--surface-2", value: "#162238", note: "Hover, raised" },
    ],
  },
  {
    title: "Borders & rules", label: "Edges & dividers",
    tokens: [
      { name: "--border",      value: "#223152", note: "Default border" },
      { name: "--border-soft", value: "#1a2540", note: "Inner / nested" },
      { name: "--rule",        value: "rgba(255,255,255,.06)", note: "Section divider" },
      { name: "--grid-line",   value: "rgba(127,168,220,.05)", note: "Hex grid texture" },
    ],
  },
  {
    title: "Foreground", label: "Text & icons",
    tokens: [
      { name: "--fg",      value: "#e7ecf5", note: "Primary text" },
      { name: "--fg-dim",  value: "#a8b3c7", note: "Body, secondary" },
      { name: "--fg-mute", value: "#6e7a94", note: "Eyebrows, meta" },
    ],
  },
  {
    title: "Accents", label: "Hextech amber",
    tokens: [
      { name: "--accent-or",    value: "#d4b468", note: "Hextech gold" },
      { name: "--accent-ambre", value: "#e39a3c", note: "Live accent: amber" },
      { name: "--accent-bleu",  value: "#6fa8dc", note: "Cool secondary" },
      { name: "--gold-soft",    value: "rgba(212,180,104,.12)", note: "Tinted bg" },
    ],
  },
];

// TIER_COLORS is sourced from LL_TIERS (components.jsx): single source of truth.
// Swatches read the live CSS token so palette overrides (if ever added) work
// without touching this file.

function Foundations() {
  return (
    <React.Fragment>
      <DSSection
        num="01"
        title="Color"
        lede="Dark-only system. The page sits on a deep midnight blue; surfaces step up two values; amber carries the eye through the page. We never mix in pure black or pure white. Every neutral is tinted toward Hextech blue."
      >
        <div className="ds-color-grid">
          {COLOR_GROUPS.map(g => (
            <ColorGroup key={g.title} group={g} />
          ))}
        </div>
      </DSSection>

      <DSSection
        num="02"
        title="Tier palette"
        lede="Ranked tiers carry their own swatches, used sparingly: leaderboard chips, progress bars, profile badges. Never as a primary surface or text color."
      >
        <div className="ds-tier-row">
          {LL_TIERS.map(t => (
            <div key={t.name} className="ds-tier-chip">
              <span className="ds-tier-swatch" style={{ background: `var(${t.var})` }} aria-hidden="true">
                <span className="ds-tier-glint"></span>
              </span>
              <span className="ds-tier-name">{t.name}</span>
              <span className="ds-tier-hex mono">{t.hex}</span>
            </div>
          ))}
        </div>
      </DSSection>

      <DSSection
        num="03"
        title="Typography"
        lede="A three-family system: EB Garamond italic for editorial titles and big numbers, Inter for body and UI, JetBrains Mono for labels, eyebrows and stats. Compact density throughout."
      >
        <TypeScale />
        <FontStack />
      </DSSection>

      <DSSection
        num="04"
        title="Spacing & rhythm"
        lede="Strict 8px scale. 4px is the absolute minimum; 12px is the only allowed half-step. Everything else is 8 · 16 · 24 · 32 · 40 · 48 · 64."
      >
        <SpacingScale />
      </DSSection>

      <DSSection
        num="05"
        title="Borders, corners & elevation"
        lede="No rounded corners. Cards are framed with single-pixel borders, accented by amber corner brackets that signal interactivity. Elevation is implied through surface stepping, not shadow."
      >
        <BordersAndCorners />
      </DSSection>

      <DSSection
        num="06"
        title="Iconography"
        lede="Stroke-only line work, 1px–1.2px weight, 24px grid. Inspired by Hextech runes: angular, hexagonal, never pillowy. Rendered by the library's <LL.Icon>."
      >
        <IconGrid />
      </DSSection>
    </React.Fragment>
  );
}

function ColorGroup({ group }) {
  return (
    <div className="ds-color-group">
      <header className="ds-block-head">
        <span className="ds-block-label mono">{group.label}</span>
        <h3 className="ds-block-title">{group.title}</h3>
      </header>
      <div className="ds-color-list">
        {group.tokens.map(t => (
          <div key={t.name} className="ds-color-row">
            <span className="ds-color-swatch" style={{ background: t.value }}></span>
            <span className="ds-color-name mono">{t.name}</span>
            <span className="ds-color-value mono">{t.value}</span>
            <span className="ds-color-note">{t.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TypeScale() {
  const items = [
    { tag: "DISPLAY · serif",      cls: "ts-display",   text: "Support.",          meta: "EB Garamond / 92px / 0.98" },
    { tag: "H1 · serif italic",    cls: "ts-h1",        text: "Tu es les yeux.",   meta: "EB Garamond italic / 56px" },
    { tag: "H2 · serif",           cls: "ts-h2",        text: "Phases de la partie", meta: "EB Garamond / 36px" },
    { tag: "H3 · serif",           cls: "ts-h3",        text: "Vision & roaming",  meta: "EB Garamond / 24px" },
    { tag: "BODY · sans",          cls: "ts-body",      text: "Le Support est le rôle transverse de l'équipe. Tu ne farms pas, tu donnes la vision.", meta: "Inter 400 / 15px / 1.55" },
    { tag: "DIM · sans",           cls: "ts-dim",       text: "Lecture estimée 15 minutes. Patch 26.X.", meta: "Inter 400 / 14px / fg-dim" },
    { tag: "EYEBROW · mono",       cls: "ts-eyebrow",   el: <LL.Eyebrow tone="accent">Rôle · Support</LL.Eyebrow>, meta: "LL.Eyebrow / type/meta 11px / uppercase" },
    { tag: "META · mono",          cls: "ts-meta",      text: "01 · 23m 14s · WIN", meta: "JetBrains Mono / 10.5px / tnum" },
  ];
  return (
    <div className="ds-type-scale">
      {items.map((i, idx) => (
        <div key={idx} className="ds-type-row">
          <span className="label-slot ds-type-tag"><LL.Eyebrow>{i.tag}</LL.Eyebrow></span>
          <span className={"ds-type-sample " + i.cls}>{i.el || i.text}</span>
          <span className="ds-type-meta mono">{i.meta}</span>
        </div>
      ))}
    </div>
  );
}

function FontStack() {
  const stacks = [
    { name: "EB Garamond", role: "Display / Titles", sample: "Aa Æ ƒ", note: "Italic for emphasis. Numbers in italic for big stats." },
    { name: "Inter",       role: "Body / UI",        sample: "Aa 0123", note: "ss01 + cv11 enabled. Letter-spacing -0.005em." },
    { name: "JetBrains Mono", role: "Labels / Stats", sample: "0/1 →", note: "11px caps, 0.14em tracking. Tabular numerals." },
  ];
  return (
    <div className="ds-fontstack">
      {stacks.map(s => (
        <div key={s.name} className="ds-font-card">
          <div className="ds-font-sample" style={{ fontFamily: s.name === "JetBrains Mono" ? "'JetBrains Mono', monospace" : (s.name === "EB Garamond" ? "'EB Garamond', serif" : "'Inter', sans-serif") }}>
            {s.sample}
          </div>
          <div className="ds-font-meta">
            <span className="ds-font-role mono">{s.role}</span>
            <h4 className="ds-font-name">{s.name}</h4>
            <p className="ds-font-note">{s.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SpacingScale() {
  const stops = [
    { mult: "0.5", css: "--s-05", px: "4px",  note: "Minimum: hairline gaps" },
    { mult: "1",   css: "--s-1",  px: "8px",  note: "Base unit" },
    { mult: "1.5", css: "--s-15", px: "12px", note: "Inline / tight" },
    { mult: "2",   css: "--s-2",  px: "16px", note: "Default gap" },
    { mult: "3",   css: "--s-3",  px: "24px", note: "Card padding" },
    { mult: "4",   css: "--s-4",  px: "32px", note: "Section blocks" },
    { mult: "5",   css: "--s-5",  px: "40px", note: "Generous" },
    { mult: "6",   css: "--s-6",  px: "48px", note: "Large gap" },
    { mult: "8",   css: "--s-8",  px: "64px", note: "Section rhythm" },
  ];
  return (
    <div className="ds-spacing">
      <div className="ds-spacing-rows">
        {stops.map(s => (
          <div key={s.mult} className="ds-spacing-row">
            <span className="ds-spacing-mult mono">×{s.mult}</span>
            <span className="ds-spacing-bar" style={{ width: s.px }}></span>
            <span className="ds-spacing-px mono">{s.px}</span>
            <span className="ds-spacing-css mono">{s.css}</span>
            <span className="ds-spacing-note">{s.note}</span>
          </div>
        ))}
      </div>
      <aside className="ds-spacing-aside">
        <span className="ds-block-label mono">Scale</span>
        <h4 className="ds-aside-title">8px base · 4px minimum</h4>
        <p>
          Spacing follows a strict <b>8px scale</b>: every gap, padding and margin
          is a multiple of <b>8</b>. <b>4px</b> is the minimum (hairline only);
          <b>12px</b> is the one allowed half-step for inline / tight contexts.
          The full ladder: <span className="mono">4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64</span>.
        </p>
        <dl className="ds-aside-dl">
          <div><dt className="mono">--s-1</dt><dd className="mono">8px</dd></div>
          <div><dt className="mono">--s-2</dt><dd className="mono">16px</dd></div>
          <div><dt className="mono">--s-3</dt><dd className="mono">24px</dd></div>
          <div><dt className="mono">--s-4</dt><dd className="mono">32px</dd></div>
        </dl>
      </aside>
    </div>
  );
}

function BordersAndCorners() {
  return (
    <div className="ds-borders-grid">
      <figure className="ds-border-fig">
        <div className="ds-border-demo">
          <span className="ds-border-corners">
            <span></span><span></span><span></span><span></span>
          </span>
          <span className="ds-border-label mono">CARD · WITH CORNERS</span>
        </div>
        <figcaption>
          <span className="mono">.phase-card</span> · 1px <span className="mono">--border</span> + 4 amber bracket corners.
          The signature frame across cards.
        </figcaption>
      </figure>

      <figure className="ds-border-fig">
        <div className="ds-border-demo ds-border-demo--simple">
          <span className="ds-border-label mono">CARD · PLAIN</span>
        </div>
        <figcaption>
          Plain 1px <span className="mono">--border</span>. Used in dense lists where corner brackets would compete.
        </figcaption>
      </figure>

      <figure className="ds-border-fig">
        <div className="ds-border-demo ds-border-demo--accent">
          <span className="ds-border-label mono">ACCENT RAIL</span>
        </div>
        <figcaption>
          2px left <span className="mono">--accent</span> rail. Quotes, exercises, callouts.
        </figcaption>
      </figure>

      <figure className="ds-border-fig">
        <div className="ds-border-demo ds-border-demo--dashed">
          <span className="ds-border-label mono">DASHED RULE</span>
        </div>
        <figcaption>
          1px dashed <span className="mono">--rule</span>. List item separators inside cards.
        </figcaption>
      </figure>
    </div>
  );
}

function IconGrid() {
  const icons = ["hex", "shield", "eye", "ward", "sword", "crown", "compass", "spark", "arrow-right", "dot"];
  return (
    <div className="ds-icons">
      {icons.map(name => (
        <div key={name} className="ds-icon-cell">
          <LL.Icon name={name} size="lg" />
          <span className="mono">{name}</span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  Foundations, ColorGroup, TypeScale, FontStack, SpacingScale, BordersAndCorners, IconGrid,
});

// ds-components.jsx: Components tab: buttons, inputs, cards, nav, charts

function Components() {
  return (
    <React.Fragment>
      <DSSection num="01" title="Buttons" lede="Two-tier system: amber primary with corner brackets, ghost secondary. All-caps mono labels at 12px, 0.14em tracking. Never rounded. Rendered by the library's <LL.Button> and <LL.ArrowLink>.">
        <ButtonsShowcase />
      </DSSection>

      <DSSection num="02" title="Inputs" lede="Single-line bordered inputs, sharp corners, mono labels above. Focus state lights up the border in amber. Rendered by the library's <LL.TextField>, <LL.SelectField>, <LL.Checkbox> and <LL.Switch>.">
        <InputsShowcase />
      </DSSection>

      <DSSection num="03" title="Tags & pills" lede="Inline metadata. The bare mono label is the library's <LL.Eyebrow tone='dim|accent'>. Never restate its recipe in CSS, never put it inside a heading. Pills and chips add a 1px border or a tinted bg: they are the library's <LL.Badge>.">
        <TagsShowcase />
      </DSSection>

      <DSSection num="04" title="Tab bar / segmented" lede="Sectioned tabs with active underline in amber. Used for archetype switching, lesson chapter nav. Rendered by the library's <LL.Tabs>.">
        <TabsShowcase />
      </DSSection>

      <DSSection num="05" title="Cards" lede="The atomic surface. Lesson, league, leaderboard rows all derive from the corner-bracketed card. Rendered by the library's <LL.Card> and <LL.TierBadge>.">
        <CardsShowcase />
      </DSSection>

      <DSSection num="06" title="Charts & progress" lede="Numeric storytelling. Slim bars, dashed gridlines, mono axis labels. No area fills, no shadows. Rendered by the library's <LL.ProgressBar>, <LL.Stat>, <LL.BarChart> and <LL.LineChart>.">
        <ChartsShowcase />
      </DSSection>

      <DSSection num="07" title="Gloss" lede="Inline annotation for LoL terms on first mention. Dotted underline that opens a small bubble, by mouse, keyboard or touch. <Gloss term=''> takes its text from LL_GLOSSARY (components.jsx) and renders the library's <LL.Gloss>. Never inline ad-hoc.">
        <GlossShowcase />
      </DSSection>

      <DSSection num="08" title="Callout" lede="Key concept / Pro tip / Trap. The library's <LL.Callout type='key|pro|trap' title=''>. Never re-implement the callout markup inline; the 2-column .callout-grid stays product-side.">
        <CalloutShowcase />
      </DSSection>

      <DSSection num="09" title="ErrorCard" lede="Symptom / Cause / Fix triad. The §06 'mistakes' template is the library's <LL.ErrorCard num title symptom cause fix />. Every future role guide reuses this verbatim.">
        <ErrorCardShowcase />
      </DSSection>

      <DSSection num="10" title="Breadcrumb" lede="Page-context indicator. Home › Roles › <current>. One per role page, above the hero. Rendered by the library's <LL.Breadcrumb>.">
        <BreadcrumbShowcase />
      </DSSection>

      <DSSection num="11" title="TOC sidebar" lede="Long-page chapter index. Fixed-position vertical list, active item in the accent, click scrolls smoothly to anchor. Rendered by the library's <LL.Toc>; the page keeps its fixed slot.">
        <TocShowcase />
      </DSSection>
    </React.Fragment>
  );
}

function GlossShowcase() {
  return (
    <div className="ds-comp-grid">
      <DemoCell label="Inline in a sentence">
        <p style={{ margin: 0, fontSize: 15, color: "var(--fg-dim)", lineHeight: 1.55 }}>
          Leave <Gloss term="CS" /> to the ADC. Place your first <Gloss term="trinket" /> at 1:25,
          then drop a <Gloss term="control ward" /> in the river bush.
        </p>
      </DemoCell>
      <DemoCell label="Override with custom def">
        <p style={{ margin: 0, fontSize: 15, color: "var(--fg-dim)", lineHeight: 1.55 }}>
          You start a fight by burning the enemy{" "}
          <Gloss term="dash" def="any movement ability that breaks displacement (e.g. Ezreal E, Lucian E)">dash</Gloss>.
        </p>
      </DemoCell>
      <DemoCell label="Term coverage (current glossary)">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 13, color: "var(--fg-dim)" }}>
          {Object.keys(LL_GLOSSARY).map(t => (
            <Gloss key={t} term={t}>{t}</Gloss>
          ))}
        </div>
      </DemoCell>
    </div>
  );
}

function ButtonsShowcase() {
  {/* Buttons live in LearningLeagues-Lib since 2026-08-30: the library docs
      are the single source (variants, forced states, props, guidelines). */}
  return (
    <div className="ds-comp-grid">
      <DemoCell label="Primary">
        <LL.Button>Quiz rôle <LL.Icon name="arrow-right" /></LL.Button>
      </DemoCell>
      <DemoCell label="Secondary · nav CTA">
        <LL.Button variant="secondary">Voir la map</LL.Button>
      </DemoCell>
      <DemoCell label="Arrow link">
        <LL.ArrowLink href="#">Lire la suite</LL.ArrowLink>
      </DemoCell>
      <DemoCell label="Full documentation">
        <LL.ArrowLink external href="https://louistinti.github.io/LearningLeagues-Lib/components/button.html">
          Button: états, props, guidelines
        </LL.ArrowLink>
      </DemoCell>
    </div>
  );
}

function InputsShowcase() {
  return (
    <div className="ds-comp-grid">
      <DemoCell label="Text input">
        <div className="ds-field"><LL.TextField label="Pseudo invocateur" defaultValue="HextechMain" autoComplete="off" /></div>
      </DemoCell>
      <DemoCell label="Focus state · click or Tab into it">
        <div className="ds-field"><LL.TextField label="Région" defaultValue="EUW" autoComplete="off" /></div>
      </DemoCell>
      <DemoCell label="Select">
        <div className="ds-field">
          <LL.SelectField
            label="Rôle principal"
            defaultValue="support"
            options={[
              { value: "top", label: "Top" },
              { value: "jungle", label: "Jungle" },
              { value: "mid", label: "Mid" },
              { value: "adc", label: "ADC" },
              { value: "support", label: "Support" },
            ]}
          />
        </div>
      </DemoCell>
      <DemoCell label="Search">
        <div className="ds-field"><LL.TextField label="Chercher un champion" type="search" placeholder="Lulu, Thresh, Nautilus..." /></div>
      </DemoCell>
      <DemoCell label="Checkbox">
        <LL.Checkbox label="Garder mes wards à jour" defaultChecked />
      </DemoCell>
      <DemoCell label="Toggle">
        <LL.Switch label="Mode compétition" defaultChecked />
      </DemoCell>
    </div>
  );
}

function TagsShowcase() {
  return (
    <div className="ds-tagrow">
      {/* The Key concept / Pro tip / Trap tags are the library Callout's own chrome: see section 08. */}
      <LL.Eyebrow>Dim label</LL.Eyebrow>
      <LL.Eyebrow tone="accent">Accent label</LL.Eyebrow>
      <LL.Badge tone="success">Easy</LL.Badge>
      <LL.Badge tone="warn">Playable</LL.Badge>
      <LL.Badge tone="danger">Hard</LL.Badge>
      <LL.Badge>Patch 26.X</LL.Badge>
      <LL.Badge tone="accent">EUW</LL.Badge>
      <LL.Badge tone="success" variant="soft">Win</LL.Badge>
      <LL.Badge tone="danger" variant="soft">Loss</LL.Badge>
    </div>
  );
}

function TabsShowcase() {
  return (
    <LL.Tabs
      label="Archetype"
      items={[
        { id: "enchanteur", tag: "01", label: "Enchanteur", panel: "Aery · Guardian · Glacial Augment" },
        { id: "engage",     tag: "02", label: "Engage",     panel: "Aftershock · Grasp of the Undying" },
        { id: "poke",       tag: "03", label: "Poke",       panel: "Arcane Comet · Summon Aery" },
      ]}
    />
  );
}

function CardsShowcase() {
  return (
    <div className="ds-cards-grid">
      <LL.Card corners="pair" title="Lesson card" meta="~12 min">
        <ol className="phase-list">
          <li>Vision control & ward placement basics</li>
          <li>Roaming triggers and timing windows</li>
          <li>Setting up your ADC for trades</li>
        </ol>
      </LL.Card>

      <LL.Card
        corners="pair"
        eyebrow="Skill · 02"
        title="Lecture de la map"
        footer={<LL.ArrowLink href="#">Lire la suite</LL.ArrowLink>}
      >
        Apprends à lire les positions des 5 ennemis sans regarder la map directement.
      </LL.Card>

      <LL.Card corners="pair" eyebrow="Current tier" meta="+12 last game">
        <div className="ds-tier-slot">
          <LL.TierBadge tier="gold" division="IV" lp={68} size="lg" />
        </div>
      </LL.Card>
    </div>
  );
}

function ChartsShowcase() {
  return (
    <div className="ds-charts-grid">
      <LL.Card eyebrow="Progress · bar" title="XP rail">
        <div className="ds-progress-demo">
          <LL.ProgressBar value={620} max={1000} valueText="620 of 1000 XP" label="XP rail" />
          <div className="ds-progress-meta">
            <span className="mono">LVL 14</span>
            <span className="mono">620 / 1000 XP</span>
          </div>
        </div>
      </LL.Card>

      <LL.Card eyebrow="Stat · numeric" title="Win-rate stat">
        <LL.Stat size="lg" label="Win rate · last 30 games" value="62" unit="%" note="+4.2 vs patch 26.W" trend="up" />
      </LL.Card>

      <LL.Card eyebrow="Chart · bar" title="KDA per role">
        <LL.BarChart
          label="KDA per role"
          data={[
            { label: "Top", value: 4.5 },
            { label: "Jng", value: 6.2 },
            { label: "Mid", value: 5.1 },
            { label: "ADC", value: 7.8 },
            { label: "Sup", value: 9.2 },
          ]}
        />
      </LL.Card>

      <LL.Card eyebrow="Chart · line" title="LP trajectory">
        <LL.LineChart
          label="LP trajectory over nine matches"
          min={0}
          max={80}
          data={[20, 35, 28, 42, 38, 55, 48, 62, 70].map((value, i) => ({ label: `M${i + 1}`, value }))}
        />
      </LL.Card>
    </div>
  );
}

function DemoCell({ label, children }) {
  return (
    <div className="ds-demo-cell">
      <div className="ds-demo-stage">{children}</div>
      <span className="ds-demo-label mono">{label}</span>
    </div>
  );
}

function CalloutShowcase() {
  return (
    <div className="callout-grid">
      <LL.Callout type="key" title="The one rule">
        Body of a <b>Key concept</b>. Use for the single most important takeaway of a section. Maximum one per section.
      </LL.Callout>
      <LL.Callout type="pro" title="Time it on cooldowns">
        Body of a <b>Pro tip</b>. Use for actionable advice that follows from the Key concept. Multiple allowed per section.
      </LL.Callout>
      <LL.Callout type="trap" title="Don't roam blind">
        Body of a <b>Trap</b>. Use for common low-Elo mistakes. Short. Direct. No hedging.
      </LL.Callout>
    </div>
  );
}

function ErrorCardShowcase() {
  const sample = [
    {
      title: "You roam at the wrong moment",
      s: "You leave bot lane when your ADC is on low HP and the enemy jungler is missing.",
      c: "You read 'roam = good' without checking the conditions.",
      f: "Roam only when (a) your lane is ahead AND the enemy jungler is accounted for, OR (b) your jungler is contesting an objective and you can help.",
    },
    {
      title: "You skip the early control ward",
      s: "You die to a tribush gank at 4 minutes with full pinks in your pocket.",
      c: "Hoarding the pink for later instead of buying when you can afford one.",
      f: "If you have 75g and you're at full HP, drop a control ward on the way back to lane. Always.",
    },
  ];
  return (
    <div className="callout-grid">
      {sample.map((e, i) => (
        <LL.ErrorCard key={i} alignRows num={String(i + 1).padStart(2, "0")} title={e.title} symptom={e.s} cause={e.c} fix={e.f} />
      ))}
    </div>
  );
}

function BreadcrumbShowcase() {
  return (
    <div className="ds-frame">
      <LL.Breadcrumb items={[{ label: "Home", href: "index.html" }, { label: "Roles" }, { label: "Support" }]} />
    </div>
  );
}

// A static specimen: its sections are not on this page, so the clicks go nowhere.
function TocShowcase() {
  return (
    <div className="ds-frame ds-frame--narrow" onClick={(e) => e.preventDefault()}>
      <LL.Toc
        activeId="s03"
        items={[
          { id: "s01", num: "01", label: "Phases" },
          { id: "s02", num: "02", label: "Map" },
          { id: "s03", num: "03", label: "Skills" },
          { id: "s04", num: "04", label: "Triangle" },
          { id: "s05", num: "05", label: "Level 2 prio" },
        ]}
      />
    </div>
  );
}

Object.assign(window, { Components, ButtonsShowcase, InputsShowcase, TagsShowcase, TabsShowcase, CardsShowcase, ChartsShowcase, DemoCell, CalloutShowcase, ErrorCardShowcase, BreadcrumbShowcase, TocShowcase });

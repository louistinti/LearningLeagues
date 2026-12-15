// ds-patterns.jsx: Patterns tab: lesson cards, leaderboard, league tier display

function Patterns() {
  return (
    <React.Fragment>
      <DSSection num="01" title="Lesson card" lede="The unit of progress on Learning Leagues. Combines a phase header, an objective list, a corner-bracketed frame, and a CTA into the lesson catalog grid. Rendered by the library's <LL.Card>.">
        <LessonCardPattern />
      </DSSection>

      <DSSection num="02" title="League tier display" lede="Shows a player's current rank, LP and trajectory. Tier color informs the icon only. Never the surrounding chrome. Rendered by the library's <LL.TierBadge>.">
        <TierDisplayPattern />
      </DSSection>

      <DSSection num="03" title="Leaderboard" lede="A vertical leaderboard for ranked weekly cohorts. Mono-numbered, dashed dividers, current user highlighted in amber. Rendered by the library's <LL.DataTable>.">
        <LeaderboardPattern />
      </DSSection>

      <DSSection num="04" title="Stat callout strip" lede="Three or four KPIs aligned to the eyebrow grid. Used at the top of a lesson recap or post-game review. Each figure is the library's <LL.Stat>.">
        <StatStripPattern />
      </DSSection>

      <DSSection num="05" title="Empty / error state" lede="When there's nothing to show, lean on the sigil. Never use sad-face illustrations or gradients. Rendered by the library's <LL.EmptyState>.">
        <EmptyStatePattern />
      </DSSection>
    </React.Fragment>
  );
}

const LESSON_DATA = [
  { num: "01", tag: "FONDAMENTAUX", time: "12 min", title: "Lecture de map", desc: "Suis les 5 ennemis sans regarder. La map est lue dans la périphérie, pas au centre.", level: "Bronze → Silver" },
  { num: "02", tag: "VISION",       time: "18 min", title: "Pose de wards Support", desc: "Quand poser, quand attendre, quand annuler. Les 4 spots qui changent ta game.", level: "Iron → Gold" },
  { num: "03", tag: "MACRO",        time: "22 min", title: "Macro objectifs",     desc: "Drake, Hérault, Baron : timings, prio par phase, et quand céder un objectif.", level: "Silver → Plat" },
];

function LessonCardPattern() {
  return (
    <div className="ds-pattern-grid ds-pattern-grid--3">
      {LESSON_DATA.map(l => (
        <LL.Card
          key={l.num}
          corners="pair"
          eyebrow={`L· ${l.num} · ${l.tag}`}
          meta={l.time}
          title={l.title}
          footer={
            <>
              <span>{l.level}</span>
              <LL.ArrowLink href="#">Commencer</LL.ArrowLink>
            </>
          }
        >
          {l.desc}
        </LL.Card>
      ))}
    </div>
  );
}

// Display-only sample data.
const TIER_DEMO = [
  { tier: "iron",     division: "II",  lp: 32 },
  { tier: "bronze",   division: "I",   lp: 78 },
  { tier: "silver",   division: "III", lp: 44 },
  { tier: "gold",     division: "IV",  lp: 68 },
  { tier: "platinum", division: "II",  lp: 12 },
];

function TierDisplayPattern() {
  return (
    <div className="ds-tiers-grid">
      {TIER_DEMO.map(d => (
        <LL.Card key={d.tier} corners="pair">
          <div className="ds-tier-slot">
            <LL.TierBadge {...d} size="lg" />
          </div>
        </LL.Card>
      ))}
    </div>
  );
}

const LEADERBOARD = [
  { rank: 1, name: "AntiVoidMain",  tier: "Diamond", div: "II", lp: 312, delta: +28, you: false },
  { rank: 2, name: "PoroWisdom",    tier: "Diamond", div: "III", lp: 287, delta: +14, you: false },
  { rank: 3, name: "HextechMid",    tier: "Diamond", div: "IV", lp: 244, delta: -6,  you: false },
  { rank: 4, name: "WardingShogun", tier: "Platinum", div: "I",  lp: 198, delta: +22, you: false },
  { rank: 5, name: "you",           tier: "Platinum", div: "II", lp: 162, delta: +18, you: true },
  { rank: 6, name: "BluePillBot",   tier: "Platinum", div: "II", lp: 154, delta: -10, you: false },
  { rank: 7, name: "FreljordFlex",  tier: "Platinum", div: "III", lp: 132, delta: +6, you: false },
  { rank: 8, name: "BaronSteal",    tier: "Platinum", div: "III", lp: 118, delta: -3, you: false },
];

const LEADERBOARD_COLUMNS = [
  { key: "rank", label: "#", mono: true },
  { key: "player", label: "Player", rowHeader: true },
  { key: "tier", label: "Tier", mono: true },
  { key: "lp", label: "LP", mono: true, align: "end" },
  { key: "delta", label: "Δ 24h", mono: true, align: "end" },
];

function LeaderboardPattern() {
  return (
    <LL.DataTable
      caption="Weekly · Cohort #14"
      note="Plat & below · 2,418 players"
      columns={LEADERBOARD_COLUMNS}
      rows={LEADERBOARD.map(p => ({
        id: p.name,
        highlight: p.you,
        cells: {
          rank: String(p.rank).padStart(2, "0"),
          player: p.name,
          tier: <LL.TierBadge tier={p.tier.toLowerCase()} division={p.div} />,
          lp: p.lp,
          delta: <span className={p.delta >= 0 ? "ds-delta-up" : "ds-delta-down"}>{p.delta >= 0 ? "+" : ""}{p.delta}</span>,
        },
      }))}
    />
  );
}

function StatStripPattern() {
  const stats = [
    { label: "Games played", value: "147", note: "this season" },
    { label: "Win rate",     value: "58", unit: "%", note: "+4.2 last patch" },
    { label: "Avg vision",   value: "42",  note: "score per game" },
    { label: "Most played",  value: "Lulu", note: "61 games · 64% WR" },
  ];
  return (
    <div className="ds-stat-strip">
      {stats.map(s => (
        <div key={s.label} className="ds-stat-cell">
          <LL.Stat {...s} />
        </div>
      ))}
    </div>
  );
}

function EmptyStatePattern() {
  return (
    <LL.EmptyState
      eyebrow="No matches · 404"
      title="Pas encore de games sur ce patch."
      action={<LL.Button variant="secondary">Voir le dernier patch</LL.Button>}
    >
      Joue au moins 3 games classées sur le patch 26.X pour débloquer ton recap hebdomadaire.
    </LL.EmptyState>
  );
}

Object.assign(window, {
  Patterns, LessonCardPattern, TierDisplayPattern, LeaderboardPattern, StatStripPattern, EmptyStatePattern
});

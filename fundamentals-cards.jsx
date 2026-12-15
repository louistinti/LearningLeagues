// fundamentals-cards.jsx: intro, section 01 primary cards, in-card radial tree.
// Depends on fundamentals-data.jsx (FUND_NODES, FUND_BY_ID) and components.jsx.

// ── Intro ───────────────────────────────────────────────────────────────────
function FundIntro() {
  return (
    <section className="ft-intro">
      <div className="shell">
        <div className="ft-intro-grid">
          <div>
            <div className="label-slot"><LL.Eyebrow tone="accent">FUNDAMENTALS · THE BASE LAYER</LL.Eyebrow></div>
            <h1 className="serif">
              The fundamentals aren't a list.<br />
              They're a <em>system.</em>
            </h1>
            <p className="ft-intro-lede">
              Six skills carry your rank, and each one feeds the others. This page shows
              how the pieces connect, so you can see where a weak habit is quietly costing
              you three lanes over. No jargon, no chasing the meta.
            </p>
            <LL.MetaStrip
              items={[
                { label: "25", value: "fundamentals" },
                { label: "6", value: "that carry your rank" },
                { label: "Read", value: "~12 min" },
                { label: "Patch", value: "26.X" },
              ]}
            />
          </div>
          <div className="ft-intro-sigil-slot"><LL.Sigil>
            <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.8">
              {/* spokes */}
              <g opacity="0.5">
                <line x1="100" y1="100" x2="100" y2="34" />
                <line x1="100" y1="100" x2="157" y2="67" />
                <line x1="100" y1="100" x2="157" y2="133" />
                <line x1="100" y1="100" x2="100" y2="166" />
                <line x1="100" y1="100" x2="43" y2="133" />
                <line x1="100" y1="100" x2="43" y2="67" />
              </g>
              {/* satellites */}
              <g fill="currentColor" stroke="none" opacity="0.85">
                <circle cx="100" cy="34" r="4" />
                <circle cx="157" cy="67" r="4" />
                <circle cx="157" cy="133" r="4" />
                <circle cx="100" cy="166" r="4" />
                <circle cx="43" cy="133" r="4" />
                <circle cx="43" cy="67" r="4" />
              </g>
              {/* outer dashed toolkit ring */}
              <circle cx="100" cy="100" r="86" strokeWidth="0.7" strokeDasharray="2 5" opacity="0.4" />
              {/* core */}
              <circle cx="100" cy="100" r="13" strokeWidth="1.4" />
              <circle cx="100" cy="100" r="4" fill="currentColor" stroke="none" />
            </svg>
          </LL.Sigil></div>
        </div>
      </div>
    </section>
  );
}

// ── Section 01: the 6 primary cards ────────────────────────────────────────
function PrimaryCards() {
  const primaries = FUND_NODES.filter((n) => n.tier === "primary");
  const [openId, setOpenId] = React.useState(null);

  return (
    <section id="s-primary" className="ft-section">
      <div className="shell">
        <div className="ft-sec-head">
          <div className="ft-sec-num">01 / THE SIX THAT CARRY YOUR RANK</div>
          <h2 className="ft-sec-title serif">Start with the <em>six.</em></h2>
          <p className="ft-sec-lede">
            Master these before anything else. Open a card to see the smaller skills it
            pulls together, then jump between them to feel how the pieces feed each other.
          </p>
        </div>

        <div className="ft-cards">
          {primaries.map((n, i) => (
            <LL.Card
              key={n.id}
              eyebrow={String(i + 1).padStart(2, "0")}
              meta={`Primary · ${n.connects.length} links`}
              title={n.name}
              onClick={() => setOpenId(n.id)}
              footer={
                <>
                  <span className="ft-card-links">
                    <span className="ft-card-feeds">Feeds</span> {n.connects.map((c) => FUND_BY_ID[c].name).slice(0, 2).join(", ")}
                    {n.connects.length > 2 ? " +" + (n.connects.length - 2) : ""}
                  </span>
                  <span className="ft-card-cta">Open tree <LL.Icon name="arrow-right" size="sm" /></span>
                </>
              }
            >
              {n.lede}
            </LL.Card>
          ))}
        </div>
      </div>

      {openId && <InCardDialog rootId={openId} onClose={() => setOpenId(null)} />}
    </section>
  );
}

// ── In-card radial tree, in a dialog ────────────────────────────────────────
// A node of the radial tree: a press, Enter or Space shows its skill.
function InCardNode({ x, y, r, name, center, active, onSelect }) {
  const text = shortName(name);
  return (
    <g
      className={"ft-incard-node" + (center ? " is-center" : "") + (active ? " is-active" : "")}
      role="button"
      tabIndex={0}
      aria-label={name}
      aria-pressed={active}
      onClick={onSelect}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(); } }}
    >
      <circle className="dot" cx={x} cy={y} r={r} />
      <text className="lbl" x={x} y={y} dominantBaseline="central" style={{ fontSize: labelFont(text, r) }}>{text}</text>
    </g>
  );
}

function InCardDialog({ rootId, onClose }) {
  const root = FUND_BY_ID[rootId];
  const [selId, setSelId] = React.useState(rootId);
  const sel = FUND_BY_ID[selId];

  // Radial geometry: root at centre, connected nodes on a ring.
  const cx = 200, cy = 200, R = 134, CENTER_R = 52, LEAF_R = 48;
  const kids = root.connects.map((id, i) => {
    const a = (-90 + (360 / root.connects.length) * i) * (Math.PI / 180);
    return { id, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });

  const selConnects = (sel.connects || []).filter((c) => FUND_BY_ID[c]);

  return (
    <LL.Dialog
      open
      size="lg"
      onClose={onClose}
      eyebrow={
        (sel.tier === "primary" ? "Primary skill" : "Connected skill") +
        (selId !== rootId ? " · via " + root.name : "")
      }
      title={sel.name}
    >
      <div className="ft-incard">
        <div className="ft-incard-viz">
          <svg className="ft-incard-svg" viewBox="10 10 380 380">
            {kids.map((k) => (
              <line key={"e" + k.id} className={"ft-incard-edge" + (selId === k.id || selId === rootId ? " is-active" : "")} x1={cx} y1={cy} x2={k.x} y2={k.y} />
            ))}
            <InCardNode x={cx} y={cy} r={CENTER_R} name={root.name} center active={selId === rootId} onSelect={() => setSelId(rootId)} />
            {kids.map((k) => (
              <InCardNode key={k.id} x={k.x} y={k.y} r={LEAF_R} name={FUND_BY_ID[k.id].name} active={selId === k.id} onSelect={() => setSelId(k.id)} />
            ))}
          </svg>
        </div>

        <div className="ft-incard-info">
          <p>{sel.lede}</p>
          {selConnects.length > 0 ? (
            <>
              <div className="label-slot ft-connect-label"><LL.Eyebrow>Feeds into</LL.Eyebrow></div>
              <div className="ft-connect-list">
                {selConnects.map((c) => (
                  <button key={c} className="ft-connect-row" onClick={() => setSelId(c)}>
                    <span className="arw">→</span>
                    <span className="ft-connect-name serif">{FUND_BY_ID[c].name}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="ft-incard-note">
              A skill others lean on. Click the centre to step back out.
            </p>
          )}
        </div>
      </div>
    </LL.Dialog>
  );
}

// Trim long names so they fit inside the small radial dots.
function shortName(name) {
  if (name.length <= 12) return name;
  if (name.includes("/")) return name.split("/")[0].trim();
  const w = name.split(" ");
  return w.length > 1 ? w[0] : name;
}

// Auto-size a mono label so it stays inside a circle of radius r, but never
// below the 12px accessibility floor (the overlay SVG renders at ~1:1, so 12
// viewBox units ≈ 12px on screen). Short words keep the cap; long ones shrink
// to 12. mono advance ≈ 0.64em; keep the string within ~82% of the diameter.
function labelFont(text, r) {
  const usable = r * 2 * 0.82;
  const fs = usable / (text.length * 0.64);
  return Math.round(Math.max(12, Math.min(15, fs)) * 10) / 10;
}

Object.assign(window, { FundIntro, PrimaryCards, InCardDialog });

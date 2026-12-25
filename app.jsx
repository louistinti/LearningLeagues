// app.jsx: generic role-guide composition. Reads window.ROLE_DATA, renders
// only the sections whose data key is present, derives section numbers/ids
// and the TOC from the rendered set.

// Ordered section registry: [dataKey, Component, tocLabel].
const SECTION_ORDER = [
  ["phases",    SectionPhases,   "Phases"],
  ["map",       SectionMap,      "Map"],
  ["skills",    SectionSkills,   "Skills"],
  ["triangle",  SectionTriangle, "Triangle"],
  ["callouts",  SectionCallouts, "Prio lvl 2"],
  ["errors",    SectionErrors,   "Mistakes"],
  ["champions", SectionChampions,"Champions"],
  ["build",     SectionBuild,    "Build"],
  ["matchups",  SectionMatchups, "Matchups"],
  ["checklist", SectionChecklist,"Checklist"],
  ["practice",  SectionPractice, "Practice"],
];

// A section renders only if its data key is present and non-empty. To DROP a
// section for a role, OMIT the key entirely. Do not set it to {} or null, or
// the component renders with undefined title/lede/payload.
function hasData(v) {
  if (!v) return false;
  if (Array.isArray(v)) return v.length > 0;
  return true;
}

// Spread the section's data object as props. For sections whose payload is an
// array under `list`/`rows`/`modes`, map it to the component's expected prop.
function sectionProps(key, data) {
  const d = data[key];
  switch (key) {
    case "phases":   return { title: d.title, lede: d.lede, phases: d.list };
    case "skills":   return { title: d.title, lede: d.lede, skills: d.list };
    case "callouts": return { title: d.title, lede: d.lede, callouts: d.list };
    case "errors":   return { title: d.title, lede: d.lede, errors: d.list };
    case "champions":return { title: d.title, lede: d.lede, champions: d.list };
    case "matchups": return { title: d.title, lede: d.lede, matchups: d.rows };
    case "build":    return { title: d.title, lede: d.lede, build: d.modes };
    case "map":      return d; // already has title/lede/pins/mapSrc/…
    case "triangle": return d; // already has title/lede/nodes/legend
    case "checklist":return d; // already has title/lede/storageKey/items/threshold
    case "practice": return d; // already has title/lede/videos/drills
    default:         return d;
  }
}

// A section can also be addressed by its data key: Top.html#build. Its id is its
// number (s08), which changes from one role to the next.
function useSectionHash(rendered) {
  React.useEffect(() => {
    const go = () => {
      const i = rendered.findIndex(([key]) => "#" + key === window.location.hash);
      if (i < 0) return;
      const section = document.getElementById("s" + String(i + 1).padStart(2, "0"));
      if (section) section.scrollIntoView();
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
}

function App() {
  const data = window.ROLE_DATA;
  const rendered = data ? SECTION_ORDER.filter(([key]) => hasData(data[key])) : [];
  useSectionHash(rendered);
  if (!data) {
    return <p style={{ padding: "120px 24px", textAlign: "center" }}>No ROLE_DATA found. Ensure the role data file (role-&lt;role&gt;.jsx) loads before app.jsx.</p>;
  }
  // A role may override a section's TOC label via data[key].tocLabel; otherwise
  // the generic SECTION_ORDER label is used.
  const tocItems = rendered.map(([key, , label], i) => ({
    id: "s" + String(i + 1).padStart(2, "0"),
    num: String(i + 1).padStart(2, "0"),
    label: (data[key] && data[key].tocLabel) || label,
  }));
  return (
    <>
      <Nav activeKey={data.meta.activeKey} />
      <TocSidebar items={tocItems} />
      <PageBreadcrumb items={[{ label: "Roles", href: "index.html#s-roles" }, { label: data.meta.breadcrumb }]} />
      <Hero
        eyebrow={data.meta.eyebrow}
        title={data.meta.title}
        intro={data.meta.intro}
        meta={data.meta.meta}
        sigil={data.meta.sigil}
      />
      {rendered.map(([key, Component], i) => {
        const num = String(i + 1).padStart(2, "0");
        return (
          <ErrorBoundary key={key} label={key}>
            <Component num={num} id={"s" + num} {...sectionProps(key, data)} />
          </ErrorBoundary>
        );
      })}
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

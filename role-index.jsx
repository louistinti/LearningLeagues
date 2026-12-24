// role-index.jsx: pages that gather one section from the five role guides
// (Champions.html, Training.html). The content stays in role-<role>.jsx: nothing is
// copied here. Each role file sets window.ROLE_DATA, so the page keeps it with
// keepRole("Top", "Top.html") right after loading the file.

window.ROLE_INDEX = [];
function keepRole(name, href) {
  if (!window.ROLE_DATA) return; // the file failed to load: the page shows the other roles
  window.ROLE_INDEX.push({ name, href, data: window.ROLE_DATA });
  window.ROLE_DATA = undefined;
}

function IndexHero({ eyebrow, title, intro, meta }) {
  return (
    <Hero
      eyebrow={<>LEARN <span className="dot"></span> {eyebrow}</>}
      title={title}
      intro={intro}
      meta={meta}
      sigil={
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.8">
          <polygon points="100,10 180,55 180,145 100,190 20,145 20,55" strokeWidth="1" opacity="0.6" />
          <polygon points="100,40 155,72 155,128 100,160 45,128 45,72" opacity="0.4" />
          <path d="M100 62 L133 86 L120 126 L80 126 L67 86 Z" strokeWidth="1.1" opacity=".7" />
          <circle cx="100" cy="100" r="5" fill="currentColor" stroke="none" opacity=".85" />
        </svg>
      }
    />
  );
}

const sectionId = (name) => name.toLowerCase();
const sectionNum = (i) => String(i + 1).padStart(2, "0");
const tocOf = (roles) => roles.map((r, i) => ({ id: sectionId(r.name), num: sectionNum(i), label: r.name }));

function IndexPage({ activeKey, label, hero, roles, children }) {
  useHashTarget();
  return (
    <>
      <Nav activeKey={activeKey} />
      <TocSidebar items={tocOf(roles)} />
      <PageBreadcrumb items={[{ label }]} />
      <IndexHero {...hero} />
      {children}
      <Footer />
    </>
  );
}

function ChampionsApp() {
  const roles = window.ROLE_INDEX.filter((r) => r.data.champions);
  const total = roles.reduce((n, r) => n + r.data.champions.list.length, 0);
  return (
    <IndexPage
      activeKey="champions"
      label="Champions"
      roles={roles}
      hero={{
        eyebrow: "CHAMPIONS",
        title: "Champions to start with",
        intro: "Three champions per role, picked because they are easy to play and teach the role. Learn one fully before adding a second.",
        meta: [{ label: "Champions", value: total }, { label: "Roles", value: roles.length }, { label: "Patch", value: LL_PATCH }],
      }}
    >
      {roles.map((r, i) => (
        <ErrorBoundary key={r.name} label={r.name}>
          <SectionChampions
            num={sectionNum(i)}
            id={sectionId(r.name)}
            title={r.name}
            lede={r.data.champions.lede}
            champions={r.data.champions.list}
            buildHref={`${r.href}#build`}
          />
        </ErrorBoundary>
      ))}
    </IndexPage>
  );
}

function TrainingApp() {
  const roles = window.ROLE_INDEX.filter((r) => r.data.practice && r.data.practice.drills);
  const total = roles.reduce((n, r) => n + r.data.practice.drills.length, 0);
  return (
    <IndexPage
      activeKey="training"
      label="Training"
      roles={roles}
      hero={{
        eyebrow: "TRAINING",
        title: "Drills for every role",
        intro: "Short exercises to run in the practice tool. Pick your role, repeat until it is automatic, then play a game.",
        meta: [{ label: "Drills", value: total }, { label: "Roles", value: roles.length }, { label: "Where", value: "Practice tool" }],
      }}
    >
      {roles.map((r, i) => (
        <ErrorBoundary key={r.name} label={r.name}>
          <section className="section shell" id={sectionId(r.name)}>
            <div className="section-head-slot">
              <LL.SectionHead num={sectionNum(i)} title={r.name} />
            </div>
            <Drills drills={r.data.practice.drills} />
            <p className="index-more">
              <LL.ArrowLink href={`${r.href}#practice`}>{`Videos for ${r.name}`}</LL.ArrowLink>
            </p>
          </section>
        </ErrorBoundary>
      ))}
    </IndexPage>
  );
}

Object.assign(window, { keepRole, ChampionsApp, TrainingApp });

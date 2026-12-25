# Learning Leagues: where to look

Static site, no build step: each HTML page loads its own scripts, transpiled in the browser. Read the row that matches the request, open those files, and stop there.

| The request is about | Read | Check |
|---|---|---|
| One role guide (Top, Jungle, Mid, ADC, Support) | `role-<role>.jsx` only: it holds all the content of that page | `<Role>.html` |
| The layout shared by the five guides | `role-sections.jsx`, `app.jsx` | the five role pages |
| Home page | `landing.jsx` | `index.html` |
| Fundamentals | `fundamentals-data.jsx` for text, then `fundamentals-cards.jsx` or `fundamentals-graph.jsx`, `fundamentals.css` | `Fundamentals.html` |
| Quiz | `quiz-data.jsx` for questions, `quiz-app.jsx` for behaviour, `quiz.css` | `Quiz.html` |
| Glossary | `glossary.jsx` | `Glossary.html` |
| Header, footer, language menu | `components.jsx` | every page |
| Colours, spacing, global look | search the class or token in `styles.css`, then read that block | every page |
| A library component (`LL.*`) | its section in `lib/ll-lib.md`: `grep -n "^#.*<Name>" lib/ll-lib.md` | the page that uses it |
| Design system reference page | `design-system.jsx`, then one of `ds-foundations.jsx`, `ds-components.jsx`, `ds-patterns.jsx` | `DesignSystem.html` |
| Run or deploy | `README.md` | |

## Do not read

- `lib/ll-lib.jsx` and `lib/ll-lib.css`: 250 KB with the catalogue, vendored from LearningLeagues-Lib. Never edit them here.
- `docs/superpowers/`: old plans, already delivered.
- The other role files, unless the request names them.

## Rules for every change

- Render a library component when one covers the need. If none does, say so.
- Every colour, space and font comes from a token. Margins and paddings are multiples of 8.
- Visible copy never uses an em dash.
- Check in a browser: serve the folder with `./serve.ps1`, then open the page. Babel cannot load scripts from `file://`.
- When a change adds, moves, renames or removes a file named here, or moves a topic elsewhere, update this table in the same commit.

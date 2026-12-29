# Jalal Ur Rahman | Software portfolio

## Run the site

Use Node 22.16 or newer. In PowerShell run `npm.cmd ci` and then `npm.cmd run dev`. Visit the local address printed by Vite. Run `npm.cmd test` for logic checks, `npm.cmd run build` to generate dist, and `npm.cmd run preview` to serve that production build. Run `node media.js` only when regenerating the local WebP files and social preview from assets/jalal-editorial.png. The compressed files in public are sufficient for deployment.

## Interview walkthrough

- **React** renders a single page. Each section is reachable by a normal fragment link. In src/main.jsx one piece of state, page, decides whether to show a native dialog. The showreel, keyboard shortcut, recruiter button and project list all use that same entry point.
- **Content** lives in src/data.js. It holds the profile, education, project records, research, skills and WebSpector stages. The one external input for project URLs is assets/links.txt. Each key uses the project ID and either .github or .demo. Use only verified public HTTPS links. Empty values hide the link.
- **Sections** in src/Sections.jsx render those records. Selecting a skill filters each project's documented tools. The WebSpector simulation advances through an illustrative example using a timer, cleared on pause or unmount. It never contacts a testing service.
- **Showreel and gallery** live in src/Showcase.jsx. Both read the same four featured projects. The 32-second reel uses a local stereo mix of English narration and original instrumental music generated separately with Sound. The music dips under speech and stops briefly at the Jarvis pause command. The website loads public/showreel-soundtrack.mp3 only when the reel opens. On GitHub Pages the browser streams the audio using HTTP range requests. The audio clock drives the captions and the four SVG demonstrations in src/ProjectScene.jsx. If audio fails, playback continues with captions. The reel pauses when the browser tab is hidden and starts paused with reduced motion. The gallery also supports swipe, arrow buttons and direct selection.
- **Playground** in src/Labs.jsx is loaded with React.lazy when someone opens a demo. src/engine.js keeps the algorithms independent of React. The compiler splits source into tokens, builds an expression tree with operator precedence, walks children before their parents to emit bytecode and runs it on a stack. It never uses eval. The browser subset handles assignments, strings, arithmetic and print. The original Python project also supports branching. The scheduler moves unfinished work to the end of a queue and records snapshots. Tic Tac Toe checks the eight possible winning lines.
- **Motion** uses Framer Motion for the name reveal, progress, section entrances, dialog changes and queue movement. Tailwind handles recurring layout utilities. CSS handles the portrait composition, orange disc, responsive spacing and print layout. The reduced motion setting skips reveals and smooth scrolling.
- **Assets** are local. The hero is a studio-style AI edit of the supplied profile photo. The originals in assets stay out of the public build. The covers are animated illustrations of example workflows. The sample bug and simulator workloads are examples. No project screenshots or test metrics have been invented.
- **Recruiter mode** uses the browser print dialog for a summary until assets/Jalal-Ur-Rahman-Resume.pdf exists at server startup or build time. When present, the Vite plugin includes that one PDF at resume.pdf. Inspect any PDF before publishing to keep private information off the site.

## Publish updates

[Live portfolio](https://jalalurrahman12.github.io/) · [Deployment history](https://github.com/JalalUrRahman12/jalalurrahman12.github.io/actions/workflows/pages.yml)

Push commits to **main** from the project root. GitHub Actions installs the locked dependencies, runs the tests, builds the site and checks its public media. Only a successful build proceeds to GitHub Pages. If a check fails, the previous release stays live. You can also start the workflow from the Actions tab on main.

For a new project, edit the projects array in `src/data.js`. Include a unique lowercase ID, title, area, year, description and comma-separated stack. New entries get a default code icon. Keep the first four featured projects in order to preserve the showreel. Add verified links to `assets/links.txt` using the same project ID. Review changes before committing. For example, after editing those two files, run these commands in PowerShell.

```powershell
git status --short
git add src/data.js assets/links.txt
git diff --cached
git commit -m "Add portfolio project"
git push
```

Stage any other changed source files or public media you intend to share as well. This is a public repository. Keep original photos, raw audio, the private brief, local QA output and credentials out of Git. All files in `public/` are copied into the site. The optional résumé in assets is ignored by default. Review it before deliberately adding a public copy.

Preview locally with `npm.cmd run dev`. Publishing requires no manual build or separate checkout. Check the Actions link above for progress or failed steps.

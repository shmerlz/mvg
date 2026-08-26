# MVG®

Merlin von Garnier — portfolio. Static HTML, CSS and JS. No build step, no
dependencies: what is in this folder is what gets served.

## Pages

| File | |
|---|---|
| `index.html` | the gateway — name, camera, two folders |
| `mvg_acting.html` | In Front — acting |
| `mvg_directing.html` | Behind — the project index |
| `work.html` | a single project, addressed by hash: `work.html#society` |
| `about.html` | the bio, embossed into the cloth plate |
| `contact.html` | both desks — agent for acting, direct for directing |

## Editing projects

`works.js` is the single source of truth. Both `mvg_directing.html` and
`work.html` read it, and it holds the description copy both pages render.
Add or change a project there and nothing else needs touching.

`slug` is the project's id in the URL — changing one breaks existing links.

## Local preview

Anything that serves static files works, e.g.

    npx serve -p 4242

Note that `serve` rewrites clean URLs and drops query strings. Project links
use a hash (`work.html#layback`) rather than a query for exactly this reason —
Vercel does the same rewriting.

## Deploying

Vercel, framework preset **Other**, no build command, output directory is the
repository root.

Two things that bite static sites on Vercel, both already handled here:

- **Filename case.** macOS ignores it, Linux does not. Every asset reference
  has been checked against the files on disk.
- **Clean URLs.** Vercel rewrites `/work.html` to `/work` and drops the query
  string, which is why project links use a hash.

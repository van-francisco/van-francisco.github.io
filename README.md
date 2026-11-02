# Van Doan | Educational App Creator

Public portfolio: **https://van-francisco.github.io/**

Two independent applications, both in development:

- **Scholar’s Road:** a browser app for recording Japanese study across different resources, with levels, visual rewards, and interactive stories.
- **Kotonoha:** a Windows notebook for collecting Japanese vocabulary and reviewing word meanings.

This repository contains the public portfolio only. It contains no private application source, binaries, study profiles, or learner data.

## Structure and deployment

- `index.html`: creator identity, two featured applications, about, and contact.
- `scholars-road.html`: project description and seven original application screenshots.
- `kotonoha.html`: project description and five native Windows application screenshots.
- `style.css`: shared responsive styles, keyboard focus, reduced-motion and print support.
- `assets/`: twelve application screenshots and a portfolio favicon.
- `.nojekyll`: serves the site as static files.
- `scripts/check.mjs`: dependency-free validation of links, images, structure, and publication boundaries.

There is no build step, runtime JavaScript, package installation, or external font service. Edit the HTML/CSS directly. The pages also work when opened from disk.

GitHub Pages uses **Deploy from a branch → `main` → `/(root)`**, with HTTPS enforced. Push changes to `main` and wait for the built-in Pages deployment. No custom workflow or paid hosting service is required.

Run `node scripts/check.mjs` before publishing. After deployment, check all three public pages, linked images, the expandable Scholar’s Road gallery, keyboard navigation, and desktop/mobile layouts.

## Screenshot provenance

Scholar’s Road screenshots are the authentic files from the original portfolio ZIP, preserved unchanged.

Kotonoha screenshots were captured through the native Windows interface of version **0.1.0a8**, using the installed development candidate and a separate demonstration profile. That profile contained eight ordinary Japanese words imported through the application. Personal study records were not used.

The five captures show the Focus Field notebook, selected word details with sourced pitch, the word editor, and a meaning-review question before and after reveal. Grading was also checked: an answer was saved and the next word appeared. These are actual application captures, not HTML recreations or generated mockups. Pitch-source attribution remains visible in the word-details capture.

The captures were already compressed JPEGs; their original bytes and resolution are retained to preserve text legibility. Images have intrinsic dimensions and descriptive alt text. Below-the-fold images load lazily, and case-study images link to their full-size files.

The demonstration CSV, database, build materials, and private source are outside this repository and are not published.

## Copy and scope

The prose follows the direct, factual style of the portfolio before the educational app redesign (commit `ef1cf0f`). Descriptions state implemented features, design decisions, the creator’s role, and development status. They make no claims about adoption or measured learning outcomes.

Only Scholar’s Road and Kotonoha are featured. The previous curriculum project and its unused assets remain removed. Earlier portfolio versions remain in Git history.

Contact uses the public GitHub profile. The email link remains omitted at the creator’s request.

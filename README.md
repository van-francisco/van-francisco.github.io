# Van Doan | Educational App Creator

Public portfolio: **https://van-francisco.github.io/**

Two independent educational applications, both in active development:

- **Scholar’s Road:** a gamified language-learning web application focused on visible progress and learner motivation.
- **Kotonoha:** an offline-first Windows application for Japanese vocabulary collection and meaning review.

This repository contains the public portfolio only. Neither application's private source, releases, or learner data is included.

## Structure and deployment

- `index.html`: creator identity, two featured applications, about, and contact.
- `scholars-road.html`: product case study and authentic application screenshots.
- `kotonoha.html`: text-first product case study.
- `style.css`: shared responsive styles, visible keyboard focus, reduced-motion and print support.
- `assets/`: seven original Scholar’s Road screenshots and a portfolio favicon.
- `.nojekyll`: serves the site as static files.
- `scripts/check.mjs`: dependency-free validation of links, assets, structure, and publication boundaries.

There is no build step, runtime JavaScript, package installation, or external font service. Edit the HTML/CSS directly. The pages also work when opened from disk.

GitHub Pages uses **Deploy from a branch → `main` → `/(root)`**, with HTTPS enforced. Push changes to `main` and wait for the built-in Pages deployment to finish. No custom workflow or paid hosting service is required.

Run `node scripts/check.mjs` before publishing. After deployment, check all three public pages, linked images, the expandable screenshot gallery, keyboard navigation, and desktop/mobile layouts.

## Accuracy and privacy

Product descriptions follow the creator-approved redesign brief. Scholar’s Road screenshots are the authentic files from the original portfolio ZIP, preserved unchanged. Kotonoha capabilities follow the creator's description of the working candidate; its private source was not inspected or published for this redesign. Unverified future features, adoption figures, learning outcomes, demos, and downloads are not claimed.

The previous curriculum project, navigation, and its eleven unused screenshots were removed from the current site. Earlier versions remain in Git history. The original ZIP and extracted copy are retained outside this repository.

Contact uses the verified public GitHub profile. The email link remains omitted at the creator's request.

## Kotonoha screenshot plan

No approved, publication-safe Kotonoha screenshots were present in the portfolio workspace at redesign time. Its typographic showcase is editorial presentation, not an application screenshot or mockup.

For a future update, supply approved captures from the working Windows candidate:

1. **Focus Field / vocabulary notebook:** show the real application with a small, publication-safe demonstration collection.
2. **Word information:** readings, meanings, pitch-source attribution, and speech controls. Include an optional image only when its publication rights are clear.
3. **Meaning review:** a real session before and after reveal, showing grading and session controls.
4. **Import or backup flow (optional):** demonstrate the real capability without personal paths or filenames.

Use demonstration data approved for public viewing. Exclude personal vocabulary, account information, private paths, and unrelated desktop content. Do not use private source assets or fabricated screenshots. Add descriptive alt text and intrinsic dimensions, retain access to the original image, and use lazy loading below the fold.

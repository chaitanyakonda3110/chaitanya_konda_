# Chaitanya Konda — Portfolio

Personal portfolio of **Konda Chaitanya Sai Teja**: a management professional with an engineering background, focused on operations, supply chain and business analytics.

It is a static single-page site built with React, Vite, TypeScript, Tailwind CSS, Framer Motion and Lucide icons. It needs no backend and no API keys, and is hosted free on GitHub Pages.

## Run locally

Requires Node.js 18 or newer (20 recommended).

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the built dist/ locally
```

## Deploy to GitHub Pages

1. Create a GitHub repository, for example `portfolio`, and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`. You can also start it manually from the **Actions** tab.

The site is then live at `https://<username>.github.io/<repo>/`. If the repository is named `<username>.github.io`, it is live at the root instead.

How the site stays host-agnostic:
- `vite.config.ts` uses `base: './'`, so asset paths are relative and the same build works for a project site or a user site.
- Project case studies use hash routes (`#/project/igris`), so deep links never hit the server, and GitHub Pages needs no SPA rewrite.
- `public/404.html` sends unknown paths back to the site root. `public/.nojekyll` turns off Jekyll processing.

## Editing content

All text lives in `src/data`. You do not need to touch the components to update content.

| File | Contents |
| --- | --- |
| `profile.ts` | Name, contact links, résumé path, hero stats, About story |
| `experience.ts` | Work experience timeline |
| `education.ts` | PGDM and B.Tech, coursework, academic projects |
| `skills.ts` | Skill map. Each skill carries its level (`applied` / `academic` / `exploring`) and its evidence |
| `projects.ts` | Project case studies: overview, problem, role, architecture, features, challenges, outcomes, links |
| `recognition.ts` | Leadership, achievements and certifications |

In each project, `features[].status` controls the **Built / In progress / Planned** badges. Leave a field out rather than guessing: every section hides itself when it has no data.

## Images

Source images are converted to WebP by a script, and the output goes into `public/assets/`:

```powershell
python scripts/prepare_assets.py
```

The script reads from the original folders on this machine (paths are listed at the top of the file) and needs Pillow and PyMuPDF. To add a screenshot, add an entry to the script (or drop a `.webp` straight into `public/assets/...`). Then reference it from `src/data/projects.ts` as `gallery: [{ src: 'assets/<project>/<file>.webp', alt: '...', caption: '...', kind: 'desktop' }]`.

`scripts/brake_pad_images.py` extracts the brake-pad sample photos and result charts from the B.Tech project report. `scripts/make_og.py` regenerates the social preview image (`public/og-image.png`) and the Apple touch icon.

The résumé served by the **Resume** buttons is `public/resume/Konda_Chaitanya_Sai_Teja_Resume.pdf`. Replace that file to update it.

## Structure

```
src/
  components/
    layout/    Navbar, Footer, animated background
    sections/  Hero, About, Overview (bento), Experience, Projects, Skills,
               Education, Leadership, Credentials, Contact
    project/   Case-study modal, architecture diagram, project visuals
    ui/        Modal, Lightbox, Reveal, Img, StatusBadge, icons
  data/        All content (see above)
  hooks/       Scroll-spy, hash routing, reduced motion
public/
  assets/      Optimised images (WebP)
  resume/      Résumé PDF
```

## Accessibility and motion

- The site has a skip link, focus-trapped modals, Esc to close, and arrow keys in the lightbox.
- All animation follows the operating system's **reduce motion** setting.

See `CONTENT_REVIEW.md` for the items Chaitanya should confirm before publishing.

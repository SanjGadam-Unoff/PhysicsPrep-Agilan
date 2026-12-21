# PHYSICS.PREP

A simple, read-only CBSE Class XII Physics progress page for Agilan. It is a static website designed for GitHub Pages.

## Files

- `index.html` — page structure
- `style.css` — visual design and responsive layout
- `script.js` — renders the paper checklist and progress
- `papers.js` — **the only file you need to edit for routine progress updates**
- `assets/favicon.svg` — tab icon

## Update progress

Open `papers.js` and find the paper you want to update:

```js
{
  id: "sp-2026-55-1-1",
  name: "CBSE SP 2026 55-1-1",
  sections: [...defaultSections],
  completed: [false, false, false, false, false]
}
```

The five values correspond to:

1. 1 Mark
2. 2 Mark
3. 3 Mark
4. Case Study
5. 5 Mark

Use `true` for completed and `false` for pending.

Example — 1 Mark and 2 Mark completed:

```js
completed: [true, true, false, false, false]
```

## Add another paper

Copy a paper object inside the `papers` array, paste it before the closing `];`, and change its `id` and `name`. Give every paper a unique `id`.

## Publish using GitHub Pages

1. Create a new GitHub repository, for example `physics-prep`.
2. Upload all files and folders from this project. Keep `index.html` in the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Open the URL shown in the Pages settings and share it with Agilan.

Whenever you edit `papers.js`, commit and push the change. GitHub Pages will publish the updated page after deployment.

## Important notes

- The website is read-only for visitors. The checkboxes are display-only; Agilan cannot change his progress.
- Anyone who has the URL can view the page. Do not put private student information on a public GitHub Pages site.
- GitHub repositories are public by default unless you choose otherwise. GitHub Pages availability for private repositories depends on your GitHub plan and repository settings.
- The page uses a Google Fonts stylesheet for typography. If offline or blocked, it falls back to system fonts.
- No database, backend, login, XAMPP, or build tools are required.

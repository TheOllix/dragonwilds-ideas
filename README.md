# Dragonwilds Ideas

An unofficial, static community ideas archive for RuneScape: Dragonwilds. Built with plain HTML, CSS and JavaScript so it can be hosted free with GitHub Pages.

## Run locally

You can open `index.html` directly in a browser. For a local web server, from this folder run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Create a GitHub account if you do not already have one.
2. Create a new repository named `dragonwilds-ideas`.
3. Set it to **Public** (GitHub Pages is available for public repositories on free accounts).
4. Upload the contents of this folder to the repository root. Make sure `index.html` is at the top level, not inside another folder.
5. In the repository, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then save.
8. Wait for the Pages deployment to finish. Your site will be available at `https://YOUR-USERNAME.github.io/dragonwilds-ideas/`.

## Change the content

Most content is stored in `js/data.js`.

- Add a category in `categories` to create a top-level category.
- Add a skill in `skills` to create a skill card under Skills.
- Add a proposal in `ideas` to populate a category or skill page.

Each proposal has an `id`, `category`, `title`, `summary`, `body`, `features` and `status`. Use lowercase, hyphen-separated IDs. For skill proposals, set `category: "skills"` and `subcategory` to the skill ID.

## Navigation

The site uses hash-based dynamic navigation. URLs such as `#skills/farming` and `#skills/farming/farming-expansion` can be shared directly. GitHub Pages does not need server-side routing configuration.

## Notes

- The site is unofficial and is not affiliated with Jagex or RuneScape.
- The included skill icons are placeholders (emoji/text). Replace them with your own game-style icons in `js/data.js` when ready.
- Add your own screenshots and artwork under `assets/images/` and reference them from the page templates when you are ready.

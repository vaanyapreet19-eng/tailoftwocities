# A Tale of Two Cities

A static HTML/CSS/JavaScript project comparing Peterborough, Ontario and Calgary, Alberta.

## Project structure

```text
tale-of-two-cities/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   └── README.md
├── .nojekyll
└── README.md
```

## Run locally

Open `index.html` in a browser. No build tools, package manager or server are required.

## Deploy to GitHub Pages

1. Upload the contents of this folder to the root of your GitHub repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select your publishing branch (usually `main`) and folder `/ (root)`.
5. Save and wait for the Pages deployment to finish.

The entry point must remain named `index.html` and must be in the published root.

## Images

The original project uses Google-hosted thumbnail image URLs. They have been kept in `css/styles.css` so the current visual design is preserved.

For a fully self-contained project, download images that you have permission to use into `images/`, then replace the `--img-*` values near the top of `css/styles.css` with local paths such as:

```css
--img-hero: url("../images/peterborough-waterfront.jpg");
```

The image directory includes its own README with the image mapping. The current environment could not download the externally hosted image files, so they have not been silently replaced with unrelated images.

## Code organization

- `index.html`: page structure and written content.
- `css/styles.css`: colours, typography, layout, responsive rules and image references.
- `js/main.js`: carousel controls, autoplay, swipe support and policy tabs.
- `images/`: location for local image assets.

## Notes

- The demographic text and figures are retained from the supplied source code. Verify all figures against the linked primary sources before using the page as a formal research publication.
- The sliders and tabs are initialized after the document loads.
- The HTML includes a viewport meta tag and a descriptive page meta description.

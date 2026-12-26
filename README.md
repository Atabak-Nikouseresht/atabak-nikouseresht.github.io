# Atabak Nikouseresht — professional portfolio

A zero-build, responsive portfolio for an MSc student in Applied Economics and Markets at the University of Bologna, focused on financial risk, data analytics and applied AI. The homepage prioritizes evidence-backed machine learning and AI information retrieval projects, alongside financial research and ongoing experience; `/projects/fraud-risk/` contains the evidence-backed IEEE-CIS case study. Built with semantic HTML, CSS and vanilla JavaScript; no production dependencies, backend, tracking scripts or external font requests.

## Local preview

Open `index.html` directly, or run `python -m http.server 8000` and visit `http://localhost:8000`.

## Deployment

GitHub Pages serves this repository from `main` at `https://atabak-nikouseresht.github.io/`. The root `.nojekyll` and Google Search Console verification artifact are preserved. `sitemap.xml` lists the homepage and the substantive fraud-risk case study; `robots.txt` points to the sitemap.

## Content accuracy

- The homepage and `/projects/fraud-risk/` report the corrected retrospective temporal evaluation: XGBoost ROC-AUC 0.887546, average precision 0.480197 and top-1% batch precision 0.870558. The fixed-budget scenario is an evaluation result, not an operational policy or loss-savings claim; feature timing and label maturity remain uncertain, and customer-level generalization was not tested.
- The Streamlit project demonstrates a local interface around a saved scikit-learn pipeline. Its form accepts eight fields while the legacy fitted transformer actively uses six; training provenance and real-world predictive performance are not established.
- The collaborative Portfolio Theory report applies diversification, mean–variance optimization, CAPM and Black–Litterman. It remains an archival academic report; its repository includes errata and does not provide source data or runnable analysis code.
- Hermes Crypto Lab demonstrates market-data processing, backtesting, research controls and versioned simulated execution. It is in frozen forward paper validation; its records do not represent live orders.
- Supporting econometrics projects are collaborative archival studies using ARDL/VAR and OLS/logit methods. Their reports and errata are public, while complete reproduction data/code are not included.
- The MSc is in progress; no graduation date or transcript is published.
- The ongoing MSc thesis focuses on digitalization risk in European banking, including tokenization and digital-asset activity. A provisional question and public evidence base are described, while the formal estimand, sample, outcomes, common windows and empirical design remain open; no findings, causal claims or systemic-risk threshold are presented.
- Credit-risk and model-validation roles are career interests; the current featured evidence is fraud-risk model evaluation, not a credit-scoring or specialist validation project.

A one-page professional resume is linked from the hero and Contact section. The site also links to the professional LinkedIn profile and public contact email.

### Global Economic Intelligence 2027

`projects/global-economic-intelligence/` summarises an independent, AI-assisted research project. Figures come from its approved release documents; firms are invented and scenarios hypothetical. Keep the thumbnail's AI-generation disclosure wherever the image appears, and do not claim the repository or the `v1.0.0` release are live before they are. The downloads are the files of the v1.0.0 release.

## Maintenance

- `index.html`: homepage content, research summary, selected project evidence, canonical/SEO metadata, Open Graph/Twitter metadata, Person schema, and favicon links.
- `projects/fraud-risk/index.html`: detailed IEEE-CIS case study with unique canonical/social metadata, TechArticle schema, accessible result tables and source links.
- `styles.css`: readable, single-file design tokens, theme palettes, responsive layouts with a compact mobile identity and portrait, comfortable touch targets, viewport-contained mobile navigation, focus/reduced-motion states, legible project summaries and horizontally accessible case-study tables.
- `script.js`: system-aware theme persistence and accessible mobile navigation; the `js` readiness class is applied only after handlers are installed, and section-focus `tabindex` values are removed on blur. Theme initialization stays in the document head so navigation remains usable without the main script.
- `tests/test_portfolio.py`, `tests/e2e/`, and `.github/workflows/portfolio-validation.yml`: standard-library structural/content checks plus pinned development-only `html-validate` 11.17.0, Playwright 1.64.1 and axe-core 4.14.0. CI runs HTML, JavaScript, browser, responsive, keyboard, theme, table-scroll and axe smoke checks on Chromium with Node 24; no restricted model data are downloaded. The inline chart widths are data-driven, so `.htmlvalidate.json` disables only the validator’s inline-style preference rule.
- `assets/logo-atabak-full.png`: transparent, high-resolution copy of the supplied horizontal mark, optimized from its already-transparent RGBA source.
- `assets/logo-atabak-full-dark.png`: same geometry and typography with the navy/blue palette lightened for contrast on dark surfaces; `*-small.webp` variants are used in the header.
- `assets/logo-atabak-mark.png`: transparent square crop of the supplied leaf/tree mark; a contrast variant is used in the footer.
- `favicon.svg`, `favicon.ico`, `favicon-48x48.png`, `favicon-192x192.png`, `assets/favicon-32.png`, and `apple-touch-icon.png`: transparent navy tree symbol derived from the owner-approved image, antialiased at each icon size; the SVG embeds the 192px raster icon. Versioned icon URLs refresh browser caches.
- `assets/social-preview.png`: original social preview, retained for the existing case study.
- `assets/portrait.webp`: 720×960 optimized professional portrait used in the responsive homepage hero.
- `assets/social-preview-2026.png`: 1200×630 homepage social preview with updated professional positioning.
- `assets/fraud-detection-streamlit-preview.webp`: visible static screenshot captured from the locally run Streamlit app; it shows form defaults, not a prediction result.
- `assets/education-highskill-age-distribution.webp`: authentic archival descriptive chart excerpt from the linked public project report; it is not a newly computed result.

No analytics, visitor identifiers, or external font assets are loaded.

## Quality checks

Run the checks from the repository root with Node 24.22.2 and Python available:

```bash
npm ci
npx playwright install chromium
npm run test:html
python -B -m unittest discover -s tests -v
node --check script.js
npm run test:e2e
```

The browser suite covers both pages at 320, 375, 390, 768, 1024, 1280 and 1440 CSS pixels in light and dark themes. It also exercises JavaScript-disabled and failed-script navigation, keyboard/focus behavior, table scrolling, the CV download, cross-page anchors and axe-core smoke checks. Axe results do not constitute full WCAG certification. CI installs the pinned development lockfile and Chromium; it does not download restricted model data.

The mobile regression suite additionally checks compact hero layout at six widths in both themes, 44px touch targets, and scrollable keyboard-accessible navigation on short landscape viewports.

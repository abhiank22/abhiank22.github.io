# Abhilash Ankola — professional website

Public portfolio hosted on GitHub Pages at https://abhilashankola.com.

A responsive static site with two browser-based apps. Pages live in their respective directories; shared design styles and public assets are in `assets/`. The site does not use analytics, a contact form, or a paid service. Contact is through LinkedIn.

## Updating content

- `index.html`: cover and career highlights.
- `career/index.html`: experience, education, skills.
- `resume/index.html` and `assets/Abhilash-Ankola-Resume.pdf`: public resume; never add a private email address or phone number.
- `about/index.html`, `contact/index.html`: biography and LinkedIn contact.
- `assets/style.css`: shared color, typography and responsive layout.
- `sitemap.xml` and `robots.txt`: update when public URLs change.
- `googlec0b25bf562c4e2e8.html`: Google Search Console ownership verification. Preserve this file.
- Homepage and About page contain identity structured data (WebSite, Person and ProfilePage); preserve factual descriptions, canonical URLs and social preview metadata.

Run locally with `python3 -m http.server 8000` from the repo root. Open http://127.0.0.1:8000. GitHub Pages deploys commits to the main branch. Preserve the CNAME file.

Project claims distinguish prototype functionality from verified user impact. Review every public claim and asset before publishing.

## Projects

- `projects/` contains the project gallery, full requirements, test guides and links to evidence and local kits. Update the HTML and downloadable documents together.
- `seedscout/` lets students search programs and build a shortlist. The separate n8n workflow runs locally after import.
- `risklens/` retrieves guidance with links to the original sources.
- `assets/inference/` contains the shared browser runtime. Model weights download only when a visitor opts in. The default features work without a model or account.
- Web checks use the source directory in each app’s `lookup.mjs`. Only fixed source identifiers are sent. The production origin is https://abhilashankola.com. Do not add credentials or private integrations to these files.

## Visual assets

- The cover is the user’s supplied LinkedIn photograph with an AI-assisted attire and background edit (navy knit polo and warm ivory-peach studio backdrop). The original attachment remains unchanged.
- Duke University logo: [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Duke_University_logo.svg), extracted from Duke University material; see [Duke brand guidelines](https://brand.duke.edu/logos/). The original artwork is retained without alteration.
- Goldman Sachs logo: [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Goldman_Sachs_logo.svg), sourced from Goldman Sachs’ published logo file. The original artwork is retained without alteration.
- Manipal Institute of Technology emblem: isolated without redrawing from the [published institute wordmark](https://pimwp.s3-accelerate.amazonaws.com/2023/02/1580212114-2.jpg); the [university’s own accreditation document](https://compliance.manipal.edu/wp-content/uploads/naac24/Criteria-6/6-1-2/6_1_2_-Information-documents-in-support-of-the-case-study.pdf#page=6) corroborates the emblem.
- Formula Manipal logo: team mark from the [official Formula Student Germany team listing](https://www.formulastudent.de/teams/fsc/details/tid/194); converted to PNG without redrawing.
- Marks identify education, previous employment and student-team involvement; this personal website is not endorsed by these organizations. The plain-text-oriented PDF resume is unchanged for recruiting systems.

## Quality checks

The portfolio and documentation work without JavaScript. The two apps use JavaScript. There is no build step. Run `python tests/check_site.py` for structural, link, asset, privacy, metadata and size-budget checks. Install `pypdf` for the PDF text check. The browser suite (`python tests/check_browser.py`) requires Playwright browsers and the axe-core test script via the `AXE_SCRIPT` environment variable. It tests Chromium, Firefox and WebKit at desktop and mobile widths, navigation, keyboard access, working images, PDF delivery, horizontal overflow and automated WCAG checks. These are test-only dependencies. The GitHub Actions workflow runs these checks on pushes and pull requests; it does not change the Pages deployment settings.

External profiles are not gated on third-party HTTP statuses because services such as LinkedIn may require login or restrict automated traffic.

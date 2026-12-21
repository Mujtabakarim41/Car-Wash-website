# Go Go Wash — Car Wash & Oil Change Website

Multi-page responsive website built with HTML5, CSS3, and vanilla JavaScript for the **EE-109203 Applications of ICT** semester project at the **Institute of Space Technology (IST), Islamabad**.

- **Group Number:** 14
- **Section:** EE 25B
- **Repository:** https://github.com/Mujtabakarim41/Car-Wash-website
- **Live Site URL (GitHub Pages):** https://mujtabakarim41.github.io/Car-Wash-website/ *(active once GitHub Pages is enabled from `main` / root)*

## Group Members

| Name | Registration No. | Suggested Role & Module Ownership |
| --- | --- | --- |
| Mujtaba Karim | 260401055 | Group Leader & Repo Setup, `index.html`, `pages/about.html`, `README.md`, GitHub Pages Deployment |
| Muhammad Aaliyaan Nouman | 260401057 | Styling (`css/style.css`), `pages/services.html`, SVG assets (`images/`) |
| Muhammad Hasan Raza | 260401020 | Booking Form (`pages/booking.html`), JavaScript (`js/script.js`), `pages/process.html` |

## Project Description

**Go Go Wash** is a local car wash, deep detailing, and express engine oil change workshop website. Visitors can explore wash packages and oil-change options, compare transparent PKR pricing in a filterable HTML table, review the 4-stage paint-safe workflow and workshop safety practices, and submit a validated booking request with an instant cost and duration estimate.

> **Note:** Prices, workshop contact details, and booking confirmations are sample project data for demonstration purposes. No backend server or database is connected.

## Folder Structure

```text
Car-Wash-website/
├── index.html              # Home page (intro, hero, services, workflow preview, team)
├── README.md               # Project documentation
├── .gitignore
├── css/
│   └── style.css           # Shared external stylesheet (responsive layout & theme)
├── js/
│   └── script.js           # Nav toggle, table filter, live estimator, form validation, FAQ
├── pages/
│   ├── services.html       # Filterable pricing table, vehicle adjustments, add-ons
│   ├── process.html        # 4-stage wash workflow, 6-step oil change, safety basics
│   ├── booking.html        # Validated booking form with instant PKR estimate & confirmation
│   └── about.html          # About, workshop info, team table, FAQ accordion
└── images/
    ├── logo-mark.svg
    ├── hero-car-wash.svg
    ├── detailing-polish.svg
    ├── oil-change.svg
    └── workflow-stages.svg
```

## Key Features

- Consistent sticky navigation bar with responsive mobile hamburger menu across all 5 pages.
- Structured HTML tables (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `scope`) with JavaScript category filtering on `pages/services.html`.
- Booking form (`pages/booking.html`) with live PKR & duration estimation, custom client-side validation (name, email, optional Pakistani phone format, vehicle, service, future date, time slot), URL pre-selection (`?service=...`), and onscreen confirmation reference card.
- Interactive FAQ accordion on `pages/about.html`.
- Pure external CSS3 and self-contained SVG graphics — no broken external links or CDN dependencies required.

## Running Locally

1. Clone or extract this repository folder.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. All CSS, JavaScript, SVG graphics, and page links use relative paths and work offline as well as on GitHub Pages.

## GitHub Pages Deployment

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait 1–2 minutes and open `https://mujtabakarim41.github.io/Car-Wash-website/`.

# AMUTUHAIRE SHEILLAH - Project Submission Webpage

A static website (HTML + CSS + JavaScript + Bootstrap 5) built for the
Website Design & Development project submission.

## Folder structure

```
SubmisssionPage/
├── index.html                  <- main webpage
├── css/
│   └── styles.css              <- external custom CSS (used alongside Bootstrap)
├── js/
│   └── script.js               <- photo-switching JavaScript
├── images/
│   ├── photo1.jpg              <- first photo
│   └── photo2.jpg              <- second photo
└── README.md                   <- this file
```

## What the page contains

- **Header** (full-width banner): "AMUTUHAIRE SHEILLAH - 25/EDS/BU/R/0030 - Exam Pass No"
- **Left column**: profile photo with **Previous Image** and **Next Image** buttons
  (clicking the photo also advances to the next one)
- **Right column**: "Your Details" box (name, reg no, exam pass no, GitHub
  username, email, phone contact)
- **Links section** (two side-by-side boxes):
  - Personal Website Links (Netlify + GitHub Pages)
  - Organisation Website Links (Netlify + GitHub Pages)
- **Footer**: "Designed by: AMUTUHAIRE SHEILLAH ..."

## Technologies used

- HTML5
- Bootstrap 5.3.2 (via CDN) - containers and grid for layout
- External CSS file (`css/styles.css`)
- Vanilla JavaScript (`js/script.js`) for the photo-switching feature

## GitHub Pages link

Once Pages is enabled (Settings -> Pages -> branch `main` / root), the site is live at:

https://sheyrah2004.github.io/SubmisssionPage/

## How to test locally

Just open `index.html` in any browser. No build step required.
(Or run `python3 -m http.server` inside this folder and visit
`http://localhost:8000`.)

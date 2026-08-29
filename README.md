# Spice Route 🍛

A responsive restaurant website built with HTML, CSS, and vanilla JavaScript — created as a web development practice project.

**Live demo:** *(add your GitHub Pages link here once deployed)*

## Features

- Fully responsive layout (mobile, tablet, desktop)
- Mobile hamburger navigation menu
- Scroll-spy active nav-link highlighting
- Scroll-triggered fade-in animations (`IntersectionObserver`)
- Menu filter — browse by **All / Vegetarian / Non-Veg**
- Reservation form with client-side validation (name, phone, date, time, guests)
- Reservation requests delivered by email through Formspree (after one-time setup)
- Back-to-top button
- Auto-updating footer year

## Tech Stack

- HTML5
- CSS3 (custom properties, Flexbox, CSS Grid)
- Vanilla JavaScript (no frameworks or libraries)

## Project Structure

```
spice-route/
├── index.html
├── style.css
├── script.js
├── *.jpeg / *.jpg   (dish & hero images)
└── README.md
```

## Running Locally

No build step needed — it's a static site.

```bash
git clone https://github.com/<your-username>/spice-route.git
cd spice-route
# then just open index.html in your browser, or serve it:
python3 -m http.server 8000
```

Visit `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under "Source", select the `main` branch and `/ (root)` folder.
4. Save — your site will be live at `https://<your-username>.github.io/spice-route/`.

## Notes

- The reservation form sends its details to Formspree, which emails them to the address you configure. Before deploying, create a free form at [Formspree](https://formspree.io/), set your inbox as its recipient, then replace `YOUR_FORM_ID` in `index.html` with the form ID Formspree provides. For example, if the endpoint is `https://formspree.io/f/abcdwxyz`, use `abcdwxyz` in that URL. No email password or secret should be added to this public website.
- Built for practice while learning web development.

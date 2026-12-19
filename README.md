# Hovli — Courtyard hotel in Bukhara

**🔗 Live demo:** [https://abdudev0989.github.io/hovli-hotel/](https://abdudev0989.github.io/hovli-hotel/)

Website for a boutique hotel in a restored 19th-century merchant's house.

## Features
- **Dusk hero**: a photo of Bukhara tilework inside the arch shifts from afternoon light to night as you scroll (a `mix-blend-mode: multiply` colour wash driven by CSS `animation-timeline: scroll()`).
- **Arch shapes** made with an SVG `mask`, filled with a girih (geometric tile) SVG pattern.
- **Booking bar**: date validation, nights calculation, filters room types by number of guests.
- **Room switcher** using the **View Transitions API** (`document.startViewTransition`) with a fallback for browsers that don't support it.
- **Reservation modal** with the native `<dialog>` element, form validation and an animated success checkmark.
- **Photo gallery** with clip-path reveal on scroll and captions on hover.
- Walking-distance bars that grow on scroll, responsive layout, `prefers-reduced-motion` support.

## Tech
HTML, CSS, vanilla JavaScript. Fonts: Bodoni Moda + Manrope (Google Fonts).

## Run
Open `index.html` in a browser, or deploy to GitHub Pages / Vercel / Netlify.

## Photos
Photos from [Unsplash](https://unsplash.com) (free to use under the Unsplash License). The hotel itself is fictional.

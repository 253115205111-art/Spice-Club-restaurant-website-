# Spice Club Restaurant Website

A responsive restaurant website built with HTML, CSS and JavaScript. It was made as a web development project for Semester 4 (2026-27).

This is a demo project. The restaurant name, address, phone number, menu and prices are sample data.

## Features

- Live open/closed status based on opening hours (11:30 AM to 2:30 AM, IST)
- Menu with category tabs and veg/non-veg labels
- Order cart with quantity controls and a running total
- Send orders and table reservations through WhatsApp
- Visit section with call button and directions link
- Light and dark mode, mobile friendly

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `styles.css` | Layout, colours and responsive design |
| `script.js` | Menu, cart, hours badge and WhatsApp messages |

## How to run

1. Download or clone this repository.
2. Keep `index.html`, `styles.css` and `script.js` in the same folder.
3. Open `index.html` in any modern browser.

The page loads Google Fonts, so an internet connection is needed for the fonts. The rest works offline.

## Live demo

If GitHub Pages is enabled, the site is at:
`https://<253115205111-art>.github.io/spice-club-restaurant-website/`

## Customising

- **Restaurant details:** edit the name, address and phone number in `index.html`, and the WhatsApp number in `script.js` (the `PHONE` value, with the country code and no `+`).
- **Menu:** edit the `MENU` object in `script.js`.
- **Colours:** change the variables at the top of `styles.css`.

## Built with

- HTML5
- CSS3 (custom properties, CSS Grid and Flexbox)
- Vanilla JavaScript
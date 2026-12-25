# Khalsa Travel Dhakar

Website for Khalsa Travel Dhakar, a taxi and car hire business in Dhakar, Miani Malahan, Gurdaspur district, Punjab.
Plain HTML, CSS and JavaScript in English and Punjabi. There is no build step.

## Phone number and hours

The phone number in `config.js` is used for both calls and WhatsApp. The opening hours come from the Google Maps listing (December 2026).
If WhatsApp moves to another number, fill in `whatsapp`. If the phone number changes, also change
`telephone` near the top of `index.html`, which is what search engines read.

## Editing

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, opening hours, links | `config.js` |
| English text | `index.html` |
| Punjabi text | the `pa` block in `app.js` |
| Routes | `ROUTES` in `app.js` |
| Towns suggested in the form and shown on the map | `PLACES` in `app.js` |

## Run and publish

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. To publish on Vercel, import this repository with the framework preset "Other" and leave the build command empty.

The site is live at https://travel-website-dhakar.vercel.app/ and Vercel publishes every change to `main`. If the address changes, replace it in
`index.html`, where it is used for the link preview picture and for search engines.

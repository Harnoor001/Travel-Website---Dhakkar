# Khalsa Travel Dhakar

Website for Khalsa Travel Dhakar, a taxi and car hire business in Dhakar, Miani Malahan, Gurdaspur district, Punjab.
Plain HTML, CSS and JavaScript in English and Punjabi. There is no build step.

## Before going live

The phone number and hours in `config.js` come from the Google Maps listing (December 2026). Check that they are right and that the
number is on WhatsApp. If WhatsApp is on another number, fill in `whatsapp` as well. If the phone number changes, also change
`telephone` near the top of `index.html`, which is what search engines read.

## Editing

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, opening hours, links | `config.js` |
| English text | `index.html` |
| Punjabi text | the `pa` block in `app.js` |
| List of places and map | `PLACES` in `app.js` |

## Run and publish

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. To publish on Vercel, import this repository with the framework preset "Other" and leave the build command empty.

Once the site has its web address, change `og:image` in `index.html` to the full URL (for example `https://your-domain/assets/share.png`) so WhatsApp and Facebook show the picture when the link is shared.

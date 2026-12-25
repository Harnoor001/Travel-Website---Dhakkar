# Khalsa Travel Dhakar

Website for Khalsa Travel Dhakar, a taxi and car hire business in Dhakar, Miani Malahan, Gurdaspur district, Punjab.
Plain HTML, CSS and JavaScript in English and Punjabi. There is no build step.

## Before going live

Open `config.js` and fill in `phone` (country code first, digits only, for example `919812345678`).
Until then the Call and WhatsApp buttons stay hidden and enquiries go to Instagram.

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

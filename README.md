# Bella Artisan Bakery Website

Static website repo for Bella Artisan Bakery in East Stroudsburg, PA.

## Source data

- `source-data/google-page.json` contains the public Google Maps payload fields that were accessible on April 26, 2026.
- `source-data/google-reviews.json` contains Google review excerpts and owner responses supplied by the owner/user in chat on April 26, 2026.
- `source-data/pocono-mountains-listing.json` contains structured data scraped from the Pocono Mountains Visitors Bureau listing.
- `source-data/public-web-notes.json` contains supplemental public web notes used for non-review marketing copy.

The Google Maps payload exposed a `4.7` rating, business metadata, current status, address, phone, coordinates, accessibility details, and image/map references. It did not expose individual Google review text, reviewer names, review dates, or review count in the public payload fetched during this scrape.

## Run locally

```bash
npm run start
```

Then open `http://127.0.0.1:4173`.

The site can also be opened directly from `index.html`.

## Brand assets

- `assets/bella-logo.svg` is a cleaned vector logo based on the supplied storefront sign photo.
- `assets/favicon.svg` is the favicon derived from the same sign design.

## Photo inventory

The current landing page uses six verified business photos:

- 1 accessible Google Maps business photo from `source-data/google-page.json`.
- 5 Pocono Mountains Visitors Bureau listing photos from `source-data/pocono-mountains-listing.json`.

The Xplore the Poconos article references an additional gallery in indexed text, but direct HTML fetches from the runtime environment returned a host-level "Site not found" response, so those image URLs could not be extracted locally.

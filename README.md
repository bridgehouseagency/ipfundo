# IPFUNDO IWACU Organization — website

A static HTML/CSS website with four pages:

- `index.html` — Home
- `about.html` — Vision, mission, philosophy, values, approach, partnerships, policies
- `programs.html` — The seven strategic program areas
- `gallery.html` — Photo gallery of past projects, filterable by program
- `contact.html` — Contact details and message form

Shared styles are in `css/style.css`, the menu and form script in `js/main.js`, and the logo in `images/logo.png`.

To view it, open `index.html` in a browser. To publish it, upload the whole folder to any static host (GitHub Pages, Netlify, cPanel, etc.).

The contact form opens the visitor's email app with the message addressed to ipfundo@gmail.com, as the site has no server.

## Adding photos to the gallery

1. Put the photo in `images/gallery/` (JPEG, about 1600px wide or smaller keeps the site fast).
2. In `gallery.html`, inside `<div class="gallery-grid" id="gallery-grid">`, add:

```html
<figure class="gallery-item" data-program="children">
  <img src="images/gallery/your-photo.jpg" alt="What the photo shows" loading="lazy">
  <figcaption>Caption visitors will read</figcaption>
</figure>
```

`data-program` is one of: `ageing`, `generations`, `children`, `women`, `rights`, `diaspora`, `environment`.

Photos are resized to at most 1600px and have their hidden metadata (such as GPS location) removed before being added.

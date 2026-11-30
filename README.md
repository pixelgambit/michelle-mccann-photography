# Michelle McCann Photography

An editorial photography portfolio for Michelle McCann, based in Riebeek West and working across Cape Town and surrounding areas.

## Preview

Open `index.html` directly in a modern browser, or serve this folder with any static HTTP server. No installation, build process, or API keys are needed.

## GitHub Pages

The site works at `https://pixelgambit.github.io/michelle-mccann-photography/`. In the repository's **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**. All asset paths are relative, so the site also works on a custom domain.

Before moving the existing domain, add it in GitHub Pages and follow GitHub's DNS instructions. The current photography website is unchanged by this project. Update the absolute Open Graph image URL in `index.html` when moving to a custom domain.

## Content and photographs

- `index.html`: page content, contact information, metadata, and structured data.
- `styles.css`: responsive design and reduced-motion support.
- `script.js`: gallery filtering, load more, accessible photo dialog, mobile navigation, and enquiry preparation.
- `photos.js`: portfolio collections and descriptions.
- `assets/`: locally stored photographs and fonts.
- `asset-sources.json`: original photograph URLs for provenance.
- `serif.css` and `sans.css`: self-hosted Cormorant Garamond and Manrope fonts; licenses are in `licenses/`.

Photographs are sourced from Michelle's existing public portfolio at https://www.michellemccann.co.za/ for her requested website redesign. Photography remains the property of its respective rights holders. No stock photographs, generated portfolio images, invented testimonials, or unverified prices are used. Review Michelle's preferred photographs and wording before public promotion.

The enquiry form opens the visitor's email application with a prepared message. Visitors still press Send in that application. After preparing an enquiry, a WhatsApp alternative appears. The site does not store submissions and does not claim a message has been sent. Direct email, phone, and WhatsApp links are also available. This intentionally works without a backend on GitHub Pages.

## Updating the portfolio

Add a photograph to `assets/`, then add its relative path, category, and a meaningful description to `photos.js`. Supported categories are Weddings, Couples, Families, Maternity, Matric, Portraits, and Pets. Keep `asset-sources.json` in sync for provenance. The homepage interleaves categories; its load-more control reveals the remaining work.

To receive enquiries directly through a web form in future, connect a suitable form service and update the visitor-facing text to describe the actual delivery behaviour.

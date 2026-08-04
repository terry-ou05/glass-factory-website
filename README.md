# Glass Factory Website Prototype

A complete static visual prototype for a professional B2B glass manufacturer. The current version includes a responsive homepage and a reusable tempered glass product-detail template. It is designed for overseas buyers, distributors, architects, contractors, and custom manufacturing customers.

Live site: <https://terry-ou05.github.io/glass-factory-website/>

## Technology Stack

- Semantic HTML5
- Tailwind CSS 3.4 CLI
- Minimal vanilla JavaScript for the mobile navigation
- No React, Vue, backend, database, or application framework

## File Structure

```text
glass-factory-website/
├── index.html
├── products/
│   └── tempered-glass.html
├── assets/
│   ├── images/
│   │   ├── home/
│   │   ├── products/
│   │   ├── factory/
│   │   └── placeholders/
│   └── icons/
├── src/
│   └── input.css
├── css/
│   └── output.css
├── js/
│   └── main.js
├── tailwind.config.js
├── package.json
├── IMAGE_REQUIREMENTS.md
└── README.md
```

## Local Development

Install the single development dependency:

```bash
pnpm install
```

Compile the Tailwind stylesheet:

```bash
pnpm run build:css
```

During design or content editing, run the watcher:

```bash
pnpm run watch:css
```

Serve the folder over a local web server so relative paths and navigation behave as they will in production. From the project root, use one of the following:

```bash
python -m http.server 8080
```

or on Windows:

```powershell
py -m http.server 8080
```

Then open `http://localhost:8080/`.

The compiled `css/output.css` is included, so a reviewer can also open `index.html` directly for a quick visual check.

## Replacing Image Placeholders

All placeholders have a fixed aspect-ratio wrapper, visible image brief, and recommended dimensions. The complete photography brief is in `IMAGE_REQUIREMENTS.md`.

Replace only the inner placeholder with an `<img>` and preserve the ratio wrapper:

```html
<div class="aspect-[4/3]">
  <img
    src="assets/images/products/tempered-glass.jpg"
    alt="Tempered glass panel with polished edges"
    class="h-full w-full object-cover"
  />
</div>
```

For images inside `products/tempered-glass.html`, start paths with `../assets/` because the page is one directory deeper.

## Duplicating the Product Detail Template

1. Copy `products/tempered-glass.html` to a new descriptive file, such as `products/laminated-glass.html`.
2. Search for the `PRODUCT TEMPLATE NOTE` and `REPLACE FOR EACH PRODUCT` comments.
3. Update the page title, meta description, Open Graph copy, breadcrumb, single `h1`, product description, summary fields, specifications, features, gallery labels, processing services, applications, and final CTA.
4. Change image names and useful alt text examples to match the new product.
5. Keep the header, mobile navigation hooks, button styles, buyer brief structure, and footer consistent.
6. Add the new page link to the homepage product card and shared footer navigation.
7. Run `pnpm run build:css` after editing so Tailwind includes any newly used utility classes.

## Placeholder Content Still Requiring Factory Input

- Company name and logo
- Year established and years of experience
- Factory area
- Monthly production capacity
- Export markets
- Available thickness ranges and maximum product sizes
- Exact product configurations and processing limits
- Surface treatment availability
- Certifications and applicable standards
- Email, phone, WhatsApp, factory address, and current copyright year
- Real product, factory, quality, packing, and application photography
- Verified delivery, inspection, packing, and export process language

Do not remove square brackets until each value has been verified by the factory. The current copy avoids specific claims about capacity, markets, history, or certification.

## Completed Pages

- `index.html`: responsive homepage with header, hero, statistics, six product categories, trust factors, manufacturing capabilities, factory gallery, applications, inquiry CTA, and footer
- `products/tempered-glass.html`: reusable product-detail mother template with breadcrumb, product hero, summary, features, specifications, gallery, processing, applications, buyer brief, and quotation CTA

## Recommended Next Steps

1. Replace the company and contact placeholders with approved information.
2. Confirm every technical specification and processing claim with production and quality teams.
3. Commission the image list in `IMAGE_REQUIREMENTS.md` and replace placeholders.
4. Create remaining product pages from the tempered glass template.
5. Add a real inquiry form or connect the CTA buttons to an approved email, CRM, or messaging workflow.
6. Add verified certification, quality-process, factory, and company-profile pages.
7. Perform a final content, accessibility, search, and browser review before public launch.

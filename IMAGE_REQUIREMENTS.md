# Image Requirements

This prototype intentionally uses labeled placeholders. Replace them only with verified factory, product, process, or application photography. Keep each image at the listed ratio and use `h-full w-full object-cover` so the layout remains stable.

## Homepage

| Page | Section | Suggested file name | Recommended dimensions | Ratio | Recommended content | Composition notes | Avoid |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | Hero | `assets/images/home/home-hero.jpg` | 1600 × 1920 px | 5:6 desktop; crops to 4:3 mobile | Factory exterior, architectural glass installation, or clean production line | Leave calm negative space; show scale and precision; keep the focal subject inside the center 70% | Generic stock factories, AI illustrations, heavy filters, unreadable signage |
| Home | Tempered Glass card | `assets/images/products/tempered-glass.jpg` | 1200 × 900 px | 4:3 | Finished tempered panel, edge detail, or project application | One clear subject; neutral background; crisp reflections | Product collages, labels baked into the image, unsafe handling |
| Home | Laminated Glass card | `assets/images/products/laminated-glass.jpg` | 1200 × 900 px | 4:3 | Laminated build-up, interlayer detail, or installed safety glazing | Show the layers or application clearly | Unverified performance graphics, text overlays |
| Home | Insulated Glass card | `assets/images/products/insulated-glass.jpg` | 1200 × 900 px | 4:3 | Insulated glass unit edge or façade application | Keep spacer and glass assembly in focus | Condensation, damaged seals, brand marks without approval |
| Home | Decorative Glass card | `assets/images/products/decorative-glass.jpg` | 1200 × 900 px | 4:3 | Pattern, texture, printing, or privacy treatment | Side lighting can reveal surface detail | Busy lifestyle stock images, over-saturated color |
| Home | Shower Glass card | `assets/images/products/shower-glass.jpg` | 1200 × 900 px | 4:3 | Finished shower panel or precise hole/notch detail | Show edges and hardware cut-outs cleanly | Consumer retail packaging, price graphics |
| Home | Architectural Glass card | `assets/images/products/architectural-glass.jpg` | 1200 × 900 px | 4:3 | Façade, partition, railing, or large-format panel | Use strong architectural lines and controlled perspective | Distorted verticals, unlicensed landmark images |
| Home | Factory exterior | `assets/images/factory/factory-exterior.jpg` | 1400 × 1050 px | 4:3 | Current facility exterior with clear access and signage | Shoot in even daylight; straighten verticals | Old or unrelated premises, vehicle plates if privacy is required |
| Home | Production line | `assets/images/factory/production-line.jpg` | 1400 × 1050 px | 4:3 | Active glass cutting, tempering, laminating, or processing equipment | Show safe work practices and clean organization | Unsafe PPE, clutter, confidential customer documents |
| Home | Quality inspection | `assets/images/factory/quality-inspection.jpg` | 1400 × 1050 px | 4:3 | Staff checking dimensions, edges, appearance, or packing | Include the inspection action and relevant instrument | Staged certificates, unreadable or invented test results |
| Home | Packaging and loading | `assets/images/factory/packaging-loading.jpg` | 1400 × 1050 px | 4:3 | Protective crates, separation materials, or container loading | Show restraint, protection, and organized handling | Exposed customer labels, damaged crates, unsafe lifting |

## Tempered Glass Product Template

| Page | Section | Suggested file name | Recommended dimensions | Ratio | Recommended content | Composition notes | Avoid |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tempered Glass | Main product image | `assets/images/products/tempered-glass-main.jpg` | 1600 × 1200 px | 4:3 | Complete custom panel or restrained product setup | Show transparency, edge quality, and scale without visual clutter | White-on-white loss of edge definition, unrealistic renders |
| Tempered Glass | Hero thumbnail: edge | `assets/images/products/tempered-glass-edge-thumb.jpg` | 900 × 600 px | 3:2 | Close view of polished or beveled edge | Use shallow angle and side light to reveal finish | Chipped or dirty edges, excessive macro blur |
| Tempered Glass | Hero thumbnail: processing | `assets/images/products/tempered-glass-processing-thumb.jpg` | 900 × 600 px | 3:2 | Hole, notch, corner, or processing operation | Keep tooling and finished detail legible | Sparks or staged effects that misrepresent the process |
| Tempered Glass | Gallery: front view | `assets/images/products/tempered-glass-front.jpg` | 1200 × 900 px | 4:3 | Full product front view | Neutral set, squared perspective | Props that hide the glass outline |
| Tempered Glass | Gallery: edge detail | `assets/images/products/tempered-glass-edge.jpg` | 1200 × 900 px | 4:3 | Edge treatment close-up | Include enough context to understand scale | Artificial sharpening halos, fingerprints |
| Tempered Glass | Gallery: processing detail | `assets/images/products/tempered-glass-processing.jpg` | 1200 × 900 px | 4:3 | Hole, corner, printing, frosting, or custom shape | Focus on workmanship and clean finish | Unapproved logos or customer drawings |
| Tempered Glass | Gallery: application | `assets/images/products/tempered-glass-application.jpg` | 1200 × 900 px | 4:3 | Installed railing, partition, shower enclosure, façade, or furniture glass | Use a real completed application with permission | Generic stock interiors that do not show the product |

## Photography and Export Notes

- Export photographs as high-quality JPEG or WebP in the sRGB color space.
- Keep the original high-resolution files outside the website project for future re-cropping.
- Remove embedded GPS metadata when site or staff privacy matters.
- Obtain usage permission for client projects, branded equipment, employees, and architectural locations.
- Confirm that safety practices, PPE, factory cleanliness, and product handling shown in each photograph match current operating standards.
- Do not publish certification marks, capacity figures, test data, or customer names until they are verified and approved.

## Replacement Pattern

Replace the complete placeholder wrapper with a normal image. Example:

```html
<div class="aspect-[4/3]">
  <img
    src="assets/images/factory/quality-inspection.jpg"
    alt="Quality technician inspecting the dimensions of a glass panel"
    class="h-full w-full object-cover"
  />
</div>
```

Retain the surrounding `aspect-*` container. Do not add width or height styles that change the requested ratio.

# Bias Atelier UI
> Made to be touched. By Brajesh Kumar.

An original couture atelier component library with tactile textile artwork, real native form state and reversible choreography.

[Live catalogue](https://brajesh31-dev.github.io/bias-atelier-ui/) · [Documentation](docs/README.md) · [Roadmap](docs/ROADMAP.md) · [Installation](docs/INSTALL.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md)

**Contents:** [Components](#component-catalogue) · [Run and verify](#run-and-verify) · [Design architecture](#design-architecture)

## Component catalogue

| Component | Actual behavior | Package name |
|---|---|---|
| [Seam Allowance](seam-allowance/) | Size and exact allowance with physical stitch marker | `@brajesh31-dev/bias-seam-allowance` |
| [Fabric Selector](fabric-selector/) | Native exclusive cloth selection | `@brajesh31-dev/bias-fabric-selector` |
| [Pattern Fold](pattern-fold/) | Reversible paper fold plus independent guides | `@brajesh31-dev/bias-pattern-fold` |
| [Bias Angle](bias-angle/) | Set a true cutting angle, with precise snapping. | `@brajesh31-dev/bias-angle` |
| [Grainline Compass](grainline-compass/) | Choose warp, weft or bias orientation for a pattern. | `@brajesh31-dev/bias-grainline-compass` |
| [Button Spacing](button-spacing/) | Calculate and lay out equal button intervals from count and span. | `@brajesh31-dev/bias-button-spacing` |
| [Pattern Mirror](pattern-mirror/) | Mirror a cut pattern with a reversible handedness preference. | `@brajesh31-dev/bias-pattern-mirror` |
| [Pocket Placement](pocket-placement/) | Drag a pocket to exact constrained two-axis coordinates. | `@brajesh31-dev/bias-pocket-placement` |
| [Notch Pair](notch-pair/) | Pair corresponding pattern notches; undo each seam link. | `@brajesh31-dev/bias-notch-pair` |
| [Textile Patchwork](textile-patchwork/) | Lay individual textile patches in a reversible sixteen-cell grid. | `@brajesh31-dev/bias-textile-patchwork` |
| [Fit Profile](fit-profile/) | Record three independent fitting measurements. | `@brajesh31-dev/bias-fit-profile` |
| [Ease Calculator](ease-calculator/) | Compare body and garment circumference to find signed ease. | `@brajesh31-dev/bias-ease-calculator` |
| [Length Converter](length-converter/) | Convert centimeters and inches, retaining the entered source value. | `@brajesh31-dev/bias-length-converter` |
| [Size Chart](size-chart/) | Compare sample garment sizes using bust, waist and hip measurements. | `@brajesh31-dev/bias-size-chart` |
| [Sleeve Length](sleeve-length/) | Adjust the precise sleeve length with a reversible cuff. | `@brajesh31-dev/bias-sleeve-length` |
| [Collar Shape](collar-shape/) | Choose one of three real collar constructions. | `@brajesh31-dev/bias-collar-shape` |
| [Hem Circumference](hem-circumference/) | Calculate the full hem circumference from the flat measured width. | `@brajesh31-dev/bias-hem-circumference` |
| [Waist Band](waist-band/) | Adjust a real waistband overlap and fastening choice. | `@brajesh31-dev/bias-waist-band` |
| [Shrinkage Estimate](shrinkage-estimate/) | Calculate pre-wash cut dimensions from measured shrinkage percentages. | `@brajesh31-dev/bias-shrinkage-estimate` |
| [Pattern Scale](pattern-scale/) | Scale original length and width from a single uniform percentage. | `@brajesh31-dev/bias-pattern-scale` |
| [Thread Contrast](thread-contrast/) | Evaluate the exact contrast of a foreground and background palette pair. | `@brajesh31-dev/bias-thread-contrast` |
| [Bobbin Winder](bobbin-winder/) | Allocate thread to a limited-capacity bobbin and undo winding steps. | `@brajesh31-dev/bias-bobbin-winder` |
| [Pleat Planner](pleat-planner/) | Calculate equal finished spacing and required extra fabric for knife pleats. | `@brajesh31-dev/bias-pleat-planner` |
| [Seam Finish](seam-finish/) | Select three actual sewn seam constructions and show their practical descriptions. | `@brajesh31-dev/bias-seam-finish` |
| [Layer Stack](layer-stack/) | Order the shell, lining and interfacing layers, with undo. | `@brajesh31-dev/bias-layer-stack` |
| [Pin Cushion](pin-cushion/) | Toggle nine individual marking pins in a velvet cushion. | `@brajesh31-dev/bias-pin-cushion` |
| [Fabric Yardage](fabric-yardage/) | Estimate rows required from fabric width, piece dimensions and count. | `@brajesh31-dev/bias-fabric-yardage` |
| [Trim Allocation](trim-allocation/) | Allocate a finite trim length between neckline, cuffs and hem. | `@brajesh31-dev/bias-trim-allocation` |
| [Cut Pack](cut-pack/) | Place three sized rectangular pattern pieces into the cloth grid without overlap. | `@brajesh31-dev/bias-cut-pack` |
| [Stitch Pitch](stitch-pitch/) | Choose the stitch length and calculate the number of intervals along a seam. | `@brajesh31-dev/bias-stitch-pitch` |
| [Embroidery Palette](embroidery-palette/) | Choose and reorder distinct thread colors with undo. | `@brajesh31-dev/bias-embroidery-palette` |
| [Label Monogram](label-monogram/) | Enter a short monogram, choose a label and preview the exact initials. | `@brajesh31-dev/bias-label-monogram` |
| [Applique Placement](applique-placement/) | Position an embroidered applique on a jacket, using pointer or keyboard. | `@brajesh31-dev/bias-applique-placement` |
| [Motif Repeat](motif-repeat/) | Set repeat spacing and row offset for a fabric motif. | `@brajesh31-dev/bias-motif-repeat` |
| [Fabric Direction](fabric-direction/) | Choose warp or weft orientation, and reverse the arrow independently. | `@brajesh31-dev/bias-fabric-direction` |
| [Swatch Compare](swatch-compare/) | Reveal before and after cloth layers with an exact adjustable comparison. | `@brajesh31-dev/bias-swatch-compare` |
| [Weave Loupe](weave-loupe/) | Inspect and magnify exact positions in a real textile photograph. | `@brajesh31-dev/bias-weave-loupe` |
| [Textile Texture Notes](textile-texture-notes/) | Compare three actual swatch records and add local texture notes. | `@brajesh31-dev/bias-textile-texture-notes` |
| [Pattern Decision](pattern-decision/) | Select independent sewing pattern alternatives and review the exact chosen set. | `@brajesh31-dev/bias-pattern-decision` |
| [Look Composition](look-composition/) | Combine a garment top, bottom and optional jacket with actual independent selections. | `@brajesh31-dev/bias-look-composition` |
| [Fitting Calendar](fitting-calendar/) | Choose an exact valid appointment date and navigate calendar months. | `@brajesh31-dev/bias-fitting-calendar` |
| [Fitting Checklist](fitting-checklist/) | Track individual fitting tasks and completion counts with undo. | `@brajesh31-dev/bias-fitting-checklist` |
| [Tailor Measurement Import](tailor-measurement-import/) | Validate a local CSV of measurement rows before applying an exact snapshot. | `@brajesh31-dev/bias-tailor-measurement-import` |
| [Cutting Sequence](cutting-sequence/) | Complete prerequisite-gated cutting tasks in order, with undo. | `@brajesh31-dev/bias-cutting-sequence` |
| [Fitting Changes](fitting-changes/) | Compare original and revised measurements, with a reversible local snapshot. | `@brajesh31-dev/bias-fitting-changes` |
| [Press Timer](press-timer/) | Run, pause and reset a real monotonic local countdown. | `@brajesh31-dev/bias-press-timer` |
| [Quality Inspection](quality-inspection/) | Record three independent inspection findings and require complete review. | `@brajesh31-dev/bias-quality-inspection` |
| [Alteration Queue](alteration-queue/) | Change and filter three local alteration jobs by status. | `@brajesh31-dev/bias-alteration-queue` |
| [Pattern Draft](pattern-draft/) | Save and restore a local pattern draft without sending it anywhere. | `@brajesh31-dev/bias-pattern-draft` |
| [Swatch Archive](swatch-archive/) | Archive and restore independent swatch records with undo. | `@brajesh31-dev/bias-swatch-archive` |
| [Fit Review](fit-review/) | Validate measurements, review an immutable local snapshot and confirm it. | `@brajesh31-dev/bias-fit-review` |
| [Fabric Care Label](fabric-care-label/) | Create a local washing, drying and ironing instruction label. | `@brajesh31-dev/bias-fabric-care-label` |
| [Material Cost](material-cost/) | Calculate exact line item prices and total for fabric, thread and buttons. | `@brajesh31-dev/bias-material-cost` |
| [Pattern Export](pattern-export/) | Preview and download exact measurement JSON or CSV bytes locally. | `@brajesh31-dev/bias-pattern-export` |
| [Studio Order Review](studio-order-review/) | Review and confirm the exact local garment-order snapshot. | `@brajesh31-dev/bias-studio-order-review` |
| [Final Outfit Board](final-outfit-board/) | Compose a constrained outfit, review and confirm the individual garment IDs. | `@brajesh31-dev/bias-final-outfit-board` |

Each control has independent HTML, CSS, ES module, WebP assets, documentation, package metadata and tests. The collection contains 56 distinct controls. Install source locally using `npm install ./seam-allowance`; GitHub Packages and verified release tarballs are the distribution channels; public npmjs publication is not used. See [installation](docs/INSTALL.md).

## Run and verify
```sh
npm run check
npm install --ignore-scripts
npx playwright install --with-deps --only-shell chromium
npm test
python -m http.server 8000
```

## Design architecture
Native semantic inputs and programmatic state control real values. CSS and separate original WebPs respond to those values. Motion is decorative only and respects reduced motion; package code is MIT and images are locally bundled. See [Artwork](NOTICE.md), [Security](SECURITY.md), [Contribution](CONTRIBUTING.md).

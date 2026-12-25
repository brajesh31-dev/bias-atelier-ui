# Install Bias Atelier

## GitHub Packages registry

Authenticate with GitHub Packages as required for the package visibility. Configure the scope without checking credentials into source:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```sh
npm install @brajesh31-dev/bias-atelier-ui --registry=https://npm.pkg.github.com
```

Import a control using the umbrella export:

```js
import '@brajesh31-dev/bias-atelier-ui/seam-allowance';
```

## Individual packages

Each component can also be installed on its own. These commands target GitHub Packages, rather than the public npmjs registry.

| Component | Install command |
|---|---|
| Seam Allowance | `npm install @brajesh31-dev/bias-seam-allowance --registry=https://npm.pkg.github.com` |
| Fabric Selector | `npm install @brajesh31-dev/bias-fabric-selector --registry=https://npm.pkg.github.com` |
| Pattern Fold | `npm install @brajesh31-dev/bias-pattern-fold --registry=https://npm.pkg.github.com` |
| Bias Angle | `npm install @brajesh31-dev/bias-angle --registry=https://npm.pkg.github.com` |
| Grainline Compass | `npm install @brajesh31-dev/bias-grainline-compass --registry=https://npm.pkg.github.com` |
| Button Spacing | `npm install @brajesh31-dev/bias-button-spacing --registry=https://npm.pkg.github.com` |
| Pattern Mirror | `npm install @brajesh31-dev/bias-pattern-mirror --registry=https://npm.pkg.github.com` |
| Pocket Placement | `npm install @brajesh31-dev/bias-pocket-placement --registry=https://npm.pkg.github.com` |
| Notch Pair | `npm install @brajesh31-dev/bias-notch-pair --registry=https://npm.pkg.github.com` |
| Textile Patchwork | `npm install @brajesh31-dev/bias-textile-patchwork --registry=https://npm.pkg.github.com` |
| Fit Profile | `npm install @brajesh31-dev/bias-fit-profile --registry=https://npm.pkg.github.com` |
| Ease Calculator | `npm install @brajesh31-dev/bias-ease-calculator --registry=https://npm.pkg.github.com` |
| Length Converter | `npm install @brajesh31-dev/bias-length-converter --registry=https://npm.pkg.github.com` |
| Size Chart | `npm install @brajesh31-dev/bias-size-chart --registry=https://npm.pkg.github.com` |
| Sleeve Length | `npm install @brajesh31-dev/bias-sleeve-length --registry=https://npm.pkg.github.com` |
| Collar Shape | `npm install @brajesh31-dev/bias-collar-shape --registry=https://npm.pkg.github.com` |
| Hem Circumference | `npm install @brajesh31-dev/bias-hem-circumference --registry=https://npm.pkg.github.com` |
| Waist Band | `npm install @brajesh31-dev/bias-waist-band --registry=https://npm.pkg.github.com` |
| Shrinkage Estimate | `npm install @brajesh31-dev/bias-shrinkage-estimate --registry=https://npm.pkg.github.com` |
| Pattern Scale | `npm install @brajesh31-dev/bias-pattern-scale --registry=https://npm.pkg.github.com` |
| Thread Contrast | `npm install @brajesh31-dev/bias-thread-contrast --registry=https://npm.pkg.github.com` |
| Bobbin Winder | `npm install @brajesh31-dev/bias-bobbin-winder --registry=https://npm.pkg.github.com` |
| Pleat Planner | `npm install @brajesh31-dev/bias-pleat-planner --registry=https://npm.pkg.github.com` |
| Seam Finish | `npm install @brajesh31-dev/bias-seam-finish --registry=https://npm.pkg.github.com` |
| Layer Stack | `npm install @brajesh31-dev/bias-layer-stack --registry=https://npm.pkg.github.com` |
| Pin Cushion | `npm install @brajesh31-dev/bias-pin-cushion --registry=https://npm.pkg.github.com` |
| Fabric Yardage | `npm install @brajesh31-dev/bias-fabric-yardage --registry=https://npm.pkg.github.com` |
| Trim Allocation | `npm install @brajesh31-dev/bias-trim-allocation --registry=https://npm.pkg.github.com` |
| Cut Pack | `npm install @brajesh31-dev/bias-cut-pack --registry=https://npm.pkg.github.com` |
| Stitch Pitch | `npm install @brajesh31-dev/bias-stitch-pitch --registry=https://npm.pkg.github.com` |
| Embroidery Palette | `npm install @brajesh31-dev/bias-embroidery-palette --registry=https://npm.pkg.github.com` |
| Label Monogram | `npm install @brajesh31-dev/bias-label-monogram --registry=https://npm.pkg.github.com` |
| Applique Placement | `npm install @brajesh31-dev/bias-applique-placement --registry=https://npm.pkg.github.com` |
| Motif Repeat | `npm install @brajesh31-dev/bias-motif-repeat --registry=https://npm.pkg.github.com` |
| Fabric Direction | `npm install @brajesh31-dev/bias-fabric-direction --registry=https://npm.pkg.github.com` |
| Swatch Compare | `npm install @brajesh31-dev/bias-swatch-compare --registry=https://npm.pkg.github.com` |
| Weave Loupe | `npm install @brajesh31-dev/bias-weave-loupe --registry=https://npm.pkg.github.com` |
| Textile Texture Notes | `npm install @brajesh31-dev/bias-textile-texture-notes --registry=https://npm.pkg.github.com` |
| Pattern Decision | `npm install @brajesh31-dev/bias-pattern-decision --registry=https://npm.pkg.github.com` |
| Look Composition | `npm install @brajesh31-dev/bias-look-composition --registry=https://npm.pkg.github.com` |
| Fitting Calendar | `npm install @brajesh31-dev/bias-fitting-calendar --registry=https://npm.pkg.github.com` |
| Fitting Checklist | `npm install @brajesh31-dev/bias-fitting-checklist --registry=https://npm.pkg.github.com` |
| Tailor Measurement Import | `npm install @brajesh31-dev/bias-tailor-measurement-import --registry=https://npm.pkg.github.com` |
| Cutting Sequence | `npm install @brajesh31-dev/bias-cutting-sequence --registry=https://npm.pkg.github.com` |
| Fitting Changes | `npm install @brajesh31-dev/bias-fitting-changes --registry=https://npm.pkg.github.com` |
| Press Timer | `npm install @brajesh31-dev/bias-press-timer --registry=https://npm.pkg.github.com` |
| Quality Inspection | `npm install @brajesh31-dev/bias-quality-inspection --registry=https://npm.pkg.github.com` |
| Alteration Queue | `npm install @brajesh31-dev/bias-alteration-queue --registry=https://npm.pkg.github.com` |
| Pattern Draft | `npm install @brajesh31-dev/bias-pattern-draft --registry=https://npm.pkg.github.com` |
| Swatch Archive | `npm install @brajesh31-dev/bias-swatch-archive --registry=https://npm.pkg.github.com` |
| Fit Review | `npm install @brajesh31-dev/bias-fit-review --registry=https://npm.pkg.github.com` |
| Fabric Care Label | `npm install @brajesh31-dev/bias-fabric-care-label --registry=https://npm.pkg.github.com` |
| Material Cost | `npm install @brajesh31-dev/bias-material-cost --registry=https://npm.pkg.github.com` |
| Pattern Export | `npm install @brajesh31-dev/bias-pattern-export --registry=https://npm.pkg.github.com` |
| Studio Order Review | `npm install @brajesh31-dev/bias-studio-order-review --registry=https://npm.pkg.github.com` |
| Final Outfit Board | `npm install @brajesh31-dev/bias-final-outfit-board --registry=https://npm.pkg.github.com` |

## Release archives

The v0.1.0 release workflow builds 56 standalone tarballs and one umbrella tarball, alongside SHA256SUMS. Verify checksums and install the downloaded archive with `npm install ./filename.tgz`. The release is immutable; new versions use a new tag. See [release history](https://github.com/brajesh31-dev/bias-atelier-ui/releases).

## Source installation

```sh
npm install ./seam-allowance
```

No runtime external dependencies. The reference gallery uses ES modules served over HTTP.

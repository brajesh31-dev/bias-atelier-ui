# Bias Atelier UI
> Made to be touched. By Brajesh Kumar.

An original couture atelier component library with tactile textile artwork, real native form state and reversible choreography.

[Live catalogue](https://brajesh31-dev.github.io/bias-atelier-ui/) · [Documentation](docs/README.md) · [Roadmap](docs/ROADMAP.md)

| Component | Actual behavior | Package name |
|---|---|---|
| [Seam Allowance](seam-allowance/) | Size and exact allowance with physical stitch marker | `@brajesh31-dev/bias-seam-allowance` |
| [Fabric Selector](fabric-selector/) | Native exclusive cloth selection | `@brajesh31-dev/bias-fabric-selector` |
| [Pattern Fold](pattern-fold/) | Reversible paper fold plus independent guides | `@brajesh31-dev/bias-pattern-fold` |
| [Bias Angle](bias-angle/) | Set a true cutting angle, with precise snapping. | `@brajesh31-dev/bias-bias-angle` |
| [Grainline Compass](grainline-compass/) | Choose warp, weft or bias orientation for a pattern. | `@brajesh31-dev/bias-grainline-compass` |
| [Button Spacing](button-spacing/) | Calculate and lay out equal button intervals from count and span. | `@brajesh31-dev/bias-button-spacing` |
| [Pattern Mirror](pattern-mirror/) | Mirror a cut pattern with a reversible handedness preference. | `@brajesh31-dev/bias-pattern-mirror` |
| [Pocket Placement](pocket-placement/) | Drag a pocket to exact constrained two-axis coordinates. | `@brajesh31-dev/bias-pocket-placement` |

Each control has independent HTML, CSS, ES module, WebP assets, documentation, package metadata and tests. This is a 56-component plan presently shipping its first eight. Install source locally using `npm install ./seam-allowance`; package names are reserved for the final verified GitHub release, not public npmjs publication.

## Run and verify
```sh
npm run check
npm install --ignore-scripts
npx playwright install chromium
npm test
python -m http.server 8000
```

## Design architecture
Native semantic inputs and programmatic state control real values. CSS and separate original WebPs respond to those values. Motion is decorative only and respects reduced motion; package code is MIT and images are locally bundled. See [Artwork](NOTICE.md), [Security](SECURITY.md), [Contribution](CONTRIBUTING.md).

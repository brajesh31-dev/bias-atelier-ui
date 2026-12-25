# Bias Atelier UI
> Made to be touched. By Brajesh Kumar.

An original couture atelier component library with tactile textile artwork, real native form state and reversible choreography.

[Live catalogue](https://brajesh31-dev.github.io/bias-atelier-ui/) · [Documentation](docs/README.md) · [Roadmap](docs/ROADMAP.md)

| Component | Actual behavior | Package name |
|---|---|---|
| [Seam Allowance](seam-allowance/) | Size and exact allowance with physical stitch marker | `@brajesh31-dev/bias-seam-allowance` |
| [Fabric Selector](fabric-selector/) | Native exclusive cloth selection | `@brajesh31-dev/bias-fabric-selector` |
| [Pattern Fold](pattern-fold/) | Reversible paper fold plus independent guides | `@brajesh31-dev/bias-pattern-fold` |

Each control has independent HTML, CSS, ES module, WebP assets, documentation, package metadata and tests. This is a 56-component plan presently shipping its first three. Install source locally using `npm install ./seam-allowance`; package names are reserved for the final verified GitHub release, not public npmjs publication.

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

# Verification and release

The v0.1.0 release is the first full 56-control edition.

1. Static validation checks package exports, per-control source syntax, required files and WebP headers.
2. Chromium browser tests exercise actual state changes, nonoverlap, arithmetic, navigation, snapshot confirmation, form reset, and local download bytes. All six desktop/mobile and motion combinations must pass.
3. Build 56 independent package archives and one umbrella archive; install all in an empty temporary directory offline and compare code, HTML and artwork byte for byte.
4. Check dependency audit and current Pages deployment. The site uses GitHub Actions, not branch deployment.
5. Publish the verified 57 tarballs plus SHA256SUMS as the versioned GitHub release. Check every archive hash and every GitHub registry version's integrity. Do not publish to npmjs or overwrite an existing release version.
6. Verify registry result, release assets, gallery and branch state. A new release must use a new tag.

Reproduce locally:

```sh
npm install --ignore-scripts --no-audit --no-fund
npm audit --audit-level=high
npm run check
npx playwright install --with-deps --only-shell chromium
npm test
npm run pack:release -- ./dist
```

GitHub registry read or install access depends on the package's permissions. The public release archive is the alternative verifiable distribution path.

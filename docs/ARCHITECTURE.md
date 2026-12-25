# Architecture

## Structure

```text
index.html + gallery.js + gallery.css
          |
          +-- independent custom elements
                  |-- native input and gesture handling
                  |-- exact local state / form association
                  |-- component-specific CSS
                  |-- original art/*.webp
                  |-- standalone index.html
          |
          +-- package exports and 56 independent manifests
                  +-- offline install and asset byte verification
                  +-- Actions gallery deployment and release
```

Each module defines one scoped custom element. The element uses an open shadow root for its independent presentation and `ElementInternals` for form association. Native radios, range, numbers, selects, buttons and checkboxes are used preferentially. `value` exposes the current serializable value, with programmatic setters validated or clamped within each control's bounds. Form reset restores the documented initial state. User changes dispatch bubbling, composed events as appropriate.

Gesture-driven controls retain actual bounded coordinates and keyboard alternatives. Calculations retain exact integer-based currency subunits where relevant and avoid accumulating unit conversion round-trip errors. Review workflows distinguish draft, reviewed snapshot and confirmed local state. Local exports are built from exactly the displayed text; no external fetch is needed to generate a file.

The gallery categorizes controls by use case, with live search and independent fullscreen demos. The Pages deployment discovers component folders from the root export map. The root manifest is private in source to reduce accidental publishing; the release packer creates a temporary public package manifest for the authorized GitHub Packages distribution only.

## Artwork

All 191 WebP layers were created for this toolkit. Separate cropped art assets are composed with real state, never a screenshot pretending to be an interaction. Original assets are locally bundled. No external CDN, tracking script, remote font, licensed recording or copyrighted music is required.

# Accessibility

These controls use native keyboard and touch-capable inputs, labelled radio groups, semantic buttons, visible focus styles, and form-associated custom elements. Live outputs describe a changed value or action without requiring a user to infer it solely from artwork. Decorative artwork is given empty alt attributes; meaningful individual samples have descriptive labels.

## Interaction

- Use Tab to enter a control, arrows to adjust range or native radio choice, Space/Enter to activate buttons, and normal native number/text/select editing.
- Drag interactions have keyboard and explicit native range equivalents.
- A disabled or unavailable action uses actual disabled semantics. Some controls allow Undo and Restore; invalid inputs are rejected rather than silently replacing the previous verified snapshot.
- Reduced-motion CSS removes ornamental transitions. Running a countdown and changing values remain meaningful even when visual motion is reduced.
- Independent full demos use native forms and their Reset button.

## Testing

Chromium automated interactions cover 930, 390 and 320 CSS pixel viewports, with and without reduced motion. The suite includes real form values and exact local download bytes. The hosted gallery is manually checked during each deployment batch. This does not claim exhaustive assistive-technology or cross-browser certification; contributors should test additional engines, screen readers, contrast, and zoom before deploying in a new product.

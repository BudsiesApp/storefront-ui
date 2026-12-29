# Design

## Context

`SfSelect.vue` schedules the active option scroll in `openDropdown()`. The `open` watcher measures the first row and computes available height and mobile placement in a separate Vue update. On first open, the scroll can run while the list still has no `max-height`. The browser then scrolls the page to the option's position in the unbounded list. Later opens can reuse the previous measurement, masking the timing problem.

The shared mobile styles and the VSF theme's desktop styles already set `overflow: auto` on `.sf-select__options`. Once the height limit applies, long lists scroll internally at both widths.

## Goals / Non-Goals

Use the same opening sequence for pointer, touch, Enter and Space. Keep the current `size`, desktop height limit, body scroll lock and keyboard navigation. Leave visual design, searchable fields and unrelated component code alone.

## Decisions

1. **Finish layout before scrolling.** Remove the scroll scheduled by `openDropdown()`. In the watcher's existing visible branch, let Vue show the list, measure it as today, then use `$nextTick` after those assignments so both `max-height` and the flipped class have reached the DOM. This also runs when the measurements stay the same. A fixed height or restoring the page after an early scroll would retain the timing problem.
2. **Size the mobile list to the space beside the field.** The shared mobile styles place the list `--spacer-sm` (16px) away from the field, so subtract that constant from the space above and below before choosing the side and limiting the height. Without it, a list that fills the available space ends outside the viewport, and a sticky field cannot be scrolled to make room. The constant must follow the stylesheet. The space is measured from the component root, so a field with bottom padding gets a slightly shorter list when space is tight.
3. **Reveal the list, then the active row.** Call `scrollIntoView({ block: "nearest" })` on the existing `scrollableList` ref on every open, independently of selection. Then reuse `scrollActiveOptionIntoView()`. Once the bounded list fits on screen, the browser can reveal the row inside it without further page movement. Targeting only the row can leave part of the list offscreen. Keep arrow, Home and End handling on the existing row-only path.

## Risks / Trade-offs

- A DOM unit test cannot measure real viewport scrolling → check the rendered height and placement at the first scroll in `SfSelect.spec.js`, then inspect the actual scroll distance, selected row and list edges in a browser. Include the mobile gift-card bottom bar and body scroll lock.
- A list taller than the viewport cannot be fully shown → retain current sizing and reveal the selection. The whole-list guarantee applies when the rendered list fits.

## Migration Plan

Use the existing `BudsiesApp/storefront-ui` publication workflows. For development, take both archives from the pushed implementation commit's `<branch>_<seven-character SHA>` preview. For the final `petsies-theme` dependency update, use the stable `optimuspro_<seven-character SHA>` release containing the fix. Branch previews are eligible for cleanup.

For each pair, verify the release manifest, source commits and checksums, update both `@storefront-ui` URLs in the VSF `package.json`, regenerate `yarn.lock` in the app container and run `node test/upgrade/storefront-ui-release-contract.js` there. Vue's shared dependency must match the direct shared URL.

With the fixed packages, remove the time-zone workaround from the app's `src/modules/gift-card`: the helper and its test, the click, Enter and Space capture handlers and associated bindings in `ConstructorDelivery.vue`, and the `12rem` cap and comment in `constructor/_form.scss`. Preserve the existing “First open of a long list” behavior. Bulk Orders receives the update through the usual merge from `petsies-theme`. To roll back the app, restore its previous package pair, lockfile and workaround together.

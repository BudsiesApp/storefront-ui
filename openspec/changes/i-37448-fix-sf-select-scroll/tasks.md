# Tasks

## 1. Fix opening in Storefront UI

- [ ] 1.1 Extend `SfSelect.spec.js` with a long list and a preselected last row. Observe the rendered height limit and mobile flip class when scrolling starts. Confirm the test catches the current premature scroll and checks that both the list and selection are revealed on first open and reopen.
- [ ] 1.2 In `SfSelect.vue`, move opening scroll work into the visible watcher's post-measurement Vue update. Reveal the list with nearest alignment, then the active row. Run `yarn test:unit SfSelect.spec.js` in `packages/vue` and confirm that opening waits for layout even on mobile and that reopening works with unchanged measurements.

The broader `SfSelect` filter also runs `_internal/SfSelectOption.spec.js`. Its existing failure comes from mounting the option without its parent and is unrelated to opening the dropdown.

## 2. Update the VSF app on the petsies-theme line

- [ ] 2.1 Verify the manifest and checksums for the pushed Storefront UI implementation commit's `<branch>_<seven-character SHA>` preview. Pin both `@storefront-ui/vue` and `@storefront-ui/shared` URLs in the app's `package.json` to that preview. In the app container, run `yarn install` to regenerate `yarn.lock` and confirm `node test/upgrade/storefront-ui-release-contract.js` passes with the same direct and indirect shared asset.
- [ ] 2.2 In `src/modules/gift-card`, delete `helpers/reveal-select-list.ts` and `test/unit/reveal-select-list.spec.ts`. Remove the import, setup return binding and click, Enter and Space capture handlers from `components/constructor/ConstructorDelivery.vue`. Remove the `12rem` options cap and its comment from `components/constructor/_form.scss`. Confirm no `revealOpenSelectList` references remain and run `yarn test:unit src/modules/gift-card` in the app container.

## 3. Inspect the component in the storefront

For each check, inspect the first open after reload and a second open from the same field position. Compare page movement with the distance the bounded list would extend past the viewport edge. Expect zero movement when it fits in place, the whole list in view and the selected row fully visible within it.

- [ ] 3.1 On Petsies `/custom-pet-photo-blankets/`, select Woven Large and reload. Check the size field at 30% and 70% of the window height at 1440×900 and 375×667. Include an upward opening at 375 px, using another low field if needed, and confirm the list appears above the field with its selection visible.
- [ ] 3.2 At 1440 px, open the header currency selector with USD selected and confirm USD is fully visible on both opens.
- [ ] 3.3 On Budsies `/giftcards/`, choose email delivery and inspect the time-zone field low on the screen at 1440×900 and 375×667 without the app workaround. Confirm the selected zone is visible, the list scrolls internally and neither the form nor the bottom bar obscures the list or its scroll controls.

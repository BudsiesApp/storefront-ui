# Tasks

## 1. Fix opening in Storefront UI

- [ ] 1.1 Extend `SfSelect.spec.js` with a long list and a preselected last row. Observe the rendered height limit and mobile flip class when scrolling starts. Confirm the test catches the current premature scroll and checks that both the list and selection are revealed on first open and reopen.
- [ ] 1.2 In `SfSelect.vue`, move opening scroll work into the visible watcher's post-measurement Vue update. Reveal the list with nearest alignment, then the active row. Run the focused `SfSelect` tests and confirm that opening waits for layout even on mobile and that reopening works with unchanged measurements.
- [ ] 1.3 Apply the existing `.sf-select__options` overflow rule in `packages/shared/styles/components/molecules/SfSelect.scss` at both widths. Verify a long list can scroll internally at desktop and mobile widths with the shared styles alone.

## 2. Inspect the component in the storefront

Use the matching VSF preview packages described in the design. For each check, inspect the first open after reload and a second open from the same field position. Compare page movement with the distance the bounded list would extend past the viewport edge. Expect zero movement when it fits in place, the whole list in view and the selected row fully visible within it.

- [ ] 2.1 On Petsies `/custom-pet-photo-blankets/`, select Woven Large and reload. Check the size field at 30% and 70% of the window height at 1440×900 and 375×667. Include an upward opening at 375 px, using another low field if needed, and confirm the list appears above the field with its selection visible.
- [ ] 2.2 At 1440 px, open the header currency selector with USD selected and confirm USD is fully visible on both opens.
- [ ] 2.3 On Budsies `/giftcards/`, choose email delivery and inspect the time-zone field low on the screen at 1440×900 and 375×667 without the app workaround. Confirm the selected zone is visible, the list scrolls internally and neither the form nor the bottom bar obscures the list or its scroll controls.

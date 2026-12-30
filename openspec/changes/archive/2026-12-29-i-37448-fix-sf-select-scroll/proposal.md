# Proposal

## Why

On the first open, `SfSelect` can scroll the page to a distant option before the list has a height limit. Shoppers lose their place and can still see the start of the list instead of their selection. The gift-card form works around this for one field.

## What Changes

- On every open, show the full height-limited list whenever it fits, moving the page only by the distance needed to reveal it.
- Let the page glide smoothly to that position. Keep scrolling instant when reduced motion is enabled and when navigating an open list with arrow keys, Home or End.
- Scroll within the list to show the entire selected option on desktop and mobile, including when the list opens upward.
- Use the shared behavior for the gift-card time-zone field and remove its local scroll handling and height cap in the consuming app.

## Capabilities

### New Capabilities

- `sf-select`: Visibility of the list and selection, page movement on open and motion preferences during navigation.

### Modified Capabilities

None.

## Impact

The fix belongs in `@storefront-ui/vue` and preserves the public API, sizing rules and keyboard controls. The VSF app on the `petsies-theme` line consumes the matching package pair. Its existing `gift-card-page-presentation` and `storefront-ui-package-consumption` requirements still apply. The shared styles, theme and publication workflows stay unchanged.

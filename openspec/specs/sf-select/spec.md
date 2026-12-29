# sf-select Specification

## Purpose
Let shoppers open an `SfSelect` on desktop or mobile and see their current choice without losing their place on the page.

## Requirements

### Requirement: Reveal the options list with minimal page movement

On the first and every subsequent open, `SfSelect` SHALL bring the whole options list into view whenever its displayed height fits the viewport. The page MUST move only by the minimum distance needed to reveal the list and selected option, with no intermediate jump. This applies with or without a selection.

#### Scenario: The list already fits at the field

- **WHEN** a shopper opens or reopens a field where the entire height-limited list fits in the available space
- **THEN** the page stays at its current position throughout opening
- **AND** the entire list is in view even if the selection is near the end of a long list

#### Scenario: The bottom of the list would be offscreen

- **WHEN** the list opens downward, fits within the viewport height and extends below the viewport at the current page position
- **THEN** the page scrolls down just enough to expose the bottom edge of the list
- **AND** the whole list is visible even if the selected option was already in view

#### Scenario: The list opens upward on mobile

- **WHEN** a shopper opens or reopens a field low on a mobile screen and its list opens above the field
- **THEN** the entire height-limited list and the selected option are visible
- **AND** the page moves only if needed to reveal the top edge and only by the distance it was offscreen

### Requirement: Reveal the selection within a long list

On every open on desktop and mobile, `SfSelect` SHALL keep the configured list height limit and internal scrolling. When an option is selected, the list MUST scroll internally as needed to show that option in full.

#### Scenario: First open with the last option selected

- **WHEN** a shopper first opens a long list after page load with the last option selected
- **THEN** the last option is fully visible within the list and on screen
- **AND** the shopper can scroll within the list to reach the earlier options

#### Scenario: Reopen after scrolling away from the selection

- **WHEN** a shopper scrolls the list away from the selected option, closes it without changing the selection and opens it again
- **THEN** the same selected option is fully visible inside the list and on screen

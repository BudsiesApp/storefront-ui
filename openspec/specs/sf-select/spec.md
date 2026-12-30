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

### Requirement: Smooth page movement on open

When opening `SfSelect` requires page movement, the page SHALL scroll smoothly to the nearest position that reveals the list and selection on both first and later opens. Revealing the selected row MUST NOT interrupt this movement. With reduced motion enabled, scrolling SHALL be instant. Arrow keys, Home and End in an open list SHALL always scroll instantly, keeping the whole list in view whenever it fits the viewport.

#### Scenario: An opening scroll runs to completion

- **WHEN** a shopper without reduced motion opens or reopens a field near the bottom of the screen and its downward list fits the viewport but extends below it
- **THEN** the page glides until the bottom of the list reaches the viewport edge
- **AND** when movement stops, the entire list and the selected option are fully visible

#### Scenario: Reduced motion is enabled

- **WHEN** a shopper with reduced motion enabled opens or reopens a field that requires scrolling
- **THEN** the page reaches the same position immediately and the selected option is visible without animation

#### Scenario: Keyboard navigation in an open list

- **WHEN** a shopper uses an arrow key, Home or End to move to an option outside the visible part of an open list
- **THEN** the active option comes into view immediately without a glide, regardless of the motion preference

#### Scenario: A key is pressed while the list is still gliding

- **WHEN** a shopper presses an arrow key, Home or End before the opening scroll has ended
- **THEN** the page reaches the opening destination immediately, with the entire list and the active option visible

### Requirement: Reveal the selection within a long list

On every open on desktop and mobile, `SfSelect` SHALL keep the configured list height limit and internal scrolling. When an option is selected, the list MUST scroll internally as needed to show that option in full.

#### Scenario: First open with the last option selected

- **WHEN** a shopper first opens a long list after page load with the last option selected
- **THEN** the last option is fully visible within the list and on screen once any opening scroll ends
- **AND** the shopper can scroll within the list to reach the earlier options

#### Scenario: Reopen after scrolling away from the selection

- **WHEN** a shopper scrolls the list away from the selected option, closes it without changing the selection and opens it again
- **THEN** the same selected option is fully visible inside the list and on screen once any opening scroll ends

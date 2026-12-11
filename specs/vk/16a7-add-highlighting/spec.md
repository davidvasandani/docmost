# Feature Specification: One-click text highlighting

**Feature dir**: `specs/vk/16a7-add-highlighting/`

**Created**: 2026-12-11

**Status**: Draft

**Input**: User description: "Add a dedicated one-click Highlight control to the Docmost editor (bubble menu + fixed toolbar + Mod-Shift-H + ==text== rule) applying the default Yellow palette highlight and removing any highlight when already highlighted."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Highlight selected text in one click (Priority: P1)

A writer selects a phrase. The floating formatting menu shows a Highlight
button (a highlighter pen) next to Bold, Italic, and the other marks. Clicking
it marks the phrase with the standard yellow highlight. Today the only path is
the "Text color" popover, then a swatch from its second grid, and many users
never find it.

**Why this priority**: This is the core of the request. Highlighting becomes
visible and takes one action.

**Independent Test**: Select text, click the Highlight button, and confirm the
text shows the yellow palette highlight and the button shows as active.

**Acceptance Scenarios**:

1. **Given** unhighlighted selected text, **When** the user clicks Highlight
   in the bubble menu, **Then** the text gets the Yellow palette highlight.
2. **Given** selected text highlighted in any palette color, **When** the user
   clicks Highlight, **Then** the highlight is removed.
3. **Given** a highlighted selection, **When** the bubble menu shows, **Then**
   the Highlight button is in its pressed/active state.

---

### User Story 2 - Highlight from the fixed toolbar (Priority: P2)

Users who turned on the fixed (docked) editor toolbar see the same Highlight
button next to the color picker. It behaves the same way and is disabled
where highlighting isn't allowed (for example inside a code block or on a
selected image).

**Why this priority**: The bubble menu hides its formatting buttons when the
fixed toolbar is on, so those users need the button there too.

**Independent Test**: Turn on the fixed toolbar, put the cursor in a
paragraph, and confirm Highlight is enabled. Move into a code block and
confirm it is disabled.

**Acceptance Scenarios**:

1. **Given** the fixed toolbar and a text selection, **When** the user clicks
   Highlight, **Then** the same toggle behavior as User Story 1 applies.
2. **Given** the cursor in a code block or an image selected, **Then** the
   Highlight button is disabled.

---

### User Story 3 - Keyboard and markdown shortcuts (Priority: P3)

Power users press `Ctrl/Cmd + Shift + H`, or type `==text==`, to highlight.
The result looks the same as using the button, including in dark mode.

**Why this priority**: Both shortcuts work today, but they produce an unstyled
browser-yellow highlight that ignores dark mode and can stack on top of an
existing colored highlight.

**Independent Test**: Press the shortcut on a selection, or type `==word==`,
and confirm the result is the Yellow palette highlight. Press the shortcut
again and confirm it is removed.

**Acceptance Scenarios**:

1. **Given** a selection, **When** the user presses Mod-Shift-H, **Then** the
   Yellow palette highlight is applied (or removed if the selection is already
   highlighted).
2. **Given** the user types `==word==`, **Then** `word` gets the Yellow
   palette highlight.

### Edge Cases

- A selection that is only partly highlighted: the button is not pressed, and
  clicking applies Yellow to the whole selection. A selection fully covered by
  highlights, even in mixed colors, is "highlighted": the button is pressed,
  and clicking removes them.
- Documents that already have colorless highlights still render as before.
  Stored data is not migrated.
- Read-only viewers don't see the editing menus, so the button never shows
  for them.

## Clarifications

### Session 2026-12-11

- Q: Does a partially highlighted selection count as "highlighted"? → A: No.
  The selection counts as highlighted only when the whole selection carries a
  highlight mark, in any color. That is the same check that drives the
  button's pressed state, so the button never shows "off" while removing
  highlights. A partial selection gets Yellow across the whole range.
  (Revised after /speckit.analyze finding 1.)
- Q: Should the button remember the last color picked in the popover? → A: No.
  It always applies Yellow (spec Assumptions). Picking a color stays in the
  popover.
- Q: Should the button be hidden in template-editing mode? → A: No. It
  appears wherever the other inline-mark buttons appear.
- Q: Should existing colorless highlights be migrated to Yellow? → A: No
  (FR-009, constitution VIII). Only new highlights get the default color.

No open questions remain.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The bubble menu MUST show a Highlight button with a
  highlighter-pen icon and a localized "Highlight" tooltip and accessible
  label.
- **FR-002**: The fixed toolbar MUST show the same Highlight button next to
  the color selector. It MUST be disabled wherever a highlight cannot be
  applied.
- **FR-003**: Activating Highlight on a selection that is not fully highlighted MUST
  apply the Yellow palette highlight, the same one as the Yellow swatch in the
  color popover.
- **FR-004**: Activating Highlight on a selection that is fully highlighted
  (in any color) MUST remove the highlight.
- **FR-005**: The button MUST reflect the selection's highlight state with a
  pressed or active indication.
- **FR-006**: Mod-Shift-H MUST behave the same as the button.
- **FR-007**: The `==text==` typing shortcut, and Tiptap's `==text==` paste
  rule wherever it runs, MUST produce the Yellow palette highlight.
  *Out of scope:* pasting plain-text Markdown goes through Docmost's
  Markdown clipboard converter, which has no `==` syntax. It already leaves
  `==text==` literal on `main`. Adding the syntax would also change
  server-side Markdown import, so it is deferred to a separate change.
- **FR-008**: The color popover's highlight grid MUST keep working as it does
  today.
- **FR-009**: Existing documents MUST render and round-trip as before. The
  document schema does not change.

### Key Entities

- **Highlight mark**: An inline annotation with a color and a color name.
  Unchanged by this feature. The feature only picks a default value (Yellow).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Highlighting a selection takes one click instead of three
  (open the color popover, find the highlight grid, pick a swatch).
- **SC-002**: The button, the shortcut, the markdown rule, and the Yellow
  swatch all produce the same highlight, verified by automated tests.
- **SC-003**: All existing editor and toolbar tests still pass.

## Assumptions

- Yellow is the default because it is the conventional highlighter color and
  is already in the palette.
- The default stays Yellow. The control does not remember the last color
  used. Picking another color is still done in the color popover.
- No new translation strings are needed: "Highlight" already exists.

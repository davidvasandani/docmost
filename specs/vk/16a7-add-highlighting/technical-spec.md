# Technical spec: Add highlighting to Docmost (16a7-add-highlighting)

## Context

The task attachment shows Docmost's editor bubble menu. Its "Text color" button
(the `A` with a color bar) opens a popover that holds both the text-color grid
and the highlight-color grid. The Highlight mark already exists
(`packages/editor-ext/src/lib/highlight.ts`, multicolor, with `colorName`), but
it is hidden: you have to open the text-color popover and pick a swatch from
the second grid. There is no visible highlight control, and nothing tells the
user it is there.

Two related gaps:

- The `Mod-Shift-H` shortcut that Tiptap ships and the `==text==` markdown
  input/paste rules both create a **colorless** `<mark>`. Docmost has no CSS
  for a bare `<mark>`, so it renders with the browser's default bright yellow
  and stays that color in dark mode. The palette swatches do switch for dark
  mode (`styles/highlight.css`).
- The shortcut toggles only a colorless mark. On text that already has a
  palette highlight, it adds a second mark instead of removing the first.

## Goal

Make highlighting a first-class, one-click formatting action:

1. A **Highlight** button (highlighter-pen icon) in the selection bubble menu,
   right after the inline marks (Bold … Code), next to the color selector.
2. The same button in the fixed toolbar, next to the color selector.
3. Clicking it on unhighlighted text applies the default highlight (palette
   **Yellow**, `#faf594`, `colorName: "yellow"`). Clicking it on highlighted
   text (any color) removes the highlight. The button shows as pressed or
   active while the selection is highlighted.
4. `Mod-Shift-H` does the same as the button.
5. The `==text==` input and paste rules produce the default Yellow palette
   highlight, so it renders the same as a toolbar highlight, including in dark
   mode.
6. The existing color popover stays as it is (it is where you pick a
   specific highlight color).

## Design

### editor-ext (`packages/editor-ext/src/lib/highlight.ts`)

- Export `DEFAULT_HIGHLIGHT_COLOR = "#faf594"` and
  `DEFAULT_HIGHLIGHT_COLOR_NAME = "yellow"`.
- Add a command `toggleDefaultHighlight()`: if the selection has any
  highlight mark, run `unsetHighlight()`. Otherwise run
  `setHighlight({ color, colorName })` with the defaults.
- Override `addKeyboardShortcuts` so that `Mod-Shift-h` calls
  `toggleDefaultHighlight()`.
- Override `addInputRules` and `addPasteRules` to use Tiptap's exported
  `inputRegex` and `pasteRegex` with `getAttributes` that return the default
  attrs.
- Schema and attributes stay the same, so existing documents and the
  server-side collaboration schema are unaffected.

### Client

- New component `components/bubble-menu/highlight-button.tsx`
  (`HighlightButton`). It takes `editor`, a `variant` (`bubble` | `toolbar`),
  an optional `disabled`, and an optional `tooltipWithinPortal`. It reads
  `isActive("highlight")` via `useEditorState`, renders an `ActionIcon` with
  `IconHighlight`, sets `aria-pressed`, and calls
  `toggleDefaultHighlight()` on click.
- `bubble-menu.tsx`: render `<HighlightButton>` after the inline-mark items
  and before `<ColorSelector>`.
- `fixed-toolbar/groups/color-group.tsx`: render `<HighlightButton>` before
  `<ColorSelector>`, disabled when `state.canHighlight === false`.
- `use-toolbar-state.ts`: add
  `canHighlight = can("setHighlight", { color: DEFAULT_HIGHLIGHT_COLOR })`.
- `color-selector.tsx`: the Yellow entry in `HIGHLIGHT_COLORS` uses the shared
  constant so the button and the palette can't drift apart.
- i18n: the `"Highlight"` key already exists in `en-US/translation.json`.

## Out of scope

- New colors, custom color pickers, or a remembered "last used" color.
- Changing how highlights are stored or exported (markdown, docx, and HTML
  export already handle the mark).

## Acceptance criteria

- AC1: Selecting text and clicking the bubble-menu Highlight button wraps it
  in `<mark data-color="#faf594" data-highlight-color-name="yellow">`.
- AC2: Clicking it again (or on text highlighted in any palette color)
  removes the highlight.
- AC3: The button has `aria-pressed="true"` while the selection is
  highlighted.
- AC4: The fixed toolbar shows the same button and it behaves the same way.
  It is disabled where highlight cannot be applied.
- AC5: `Mod-Shift-H` toggles the default highlight. It removes any
  palette-colored highlight.
- AC6: Typing `==word==` produces a Yellow palette highlight, not a
  colorless `<mark>`. Plain-text Markdown paste of `==word==` is a
  pre-existing gap and out of scope (research.md, Decision 5).
- AC7: Existing tests pass. New unit tests cover AC1–AC3 and AC5–AC6.
  Client typecheck and build pass.

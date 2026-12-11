# Research: One-click text highlighting

## Decision 1: Toggle semantics

- **Decision**: If any highlight is present in the selection, remove it.
  Otherwise apply Yellow.
- **Rationale**: Tiptap's `toggleHighlight({color})` only checks whether a
  mark with *those exact attrs* is active. On a blue highlight it would
  recolor the text yellow instead of removing it, so the button would never
  work as an "off" switch.
- **Alternatives rejected**: Plain `toggleMark` with Yellow attrs, for the
  reason above.

## Decision 2: Where the logic lives

- **Decision**: A Tiptap command (`toggleDefaultHighlight`) in
  `packages/editor-ext`.
- **Rationale**: The button, the fixed toolbar, and the keyboard shortcut all
  call one command. Any other editor that loads the extension gets the same
  behavior.
- **Alternatives rejected**: A client-only helper, which can't serve the
  keyboard shortcut defined inside the extension.

## Decision 3: Input and paste rules

- **Decision**: Reuse `inputRegex` and `pasteRegex` exported by
  `@tiptap/extension-highlight`, with `getAttributes` returning the Yellow
  attrs.
- **Rationale**: Colorless marks get no Docmost styling. They render as the
  browser's default yellow and ignore dark mode (`styles/highlight.css` only
  styles palette `data-color` values).

## Decision 4: Icon

- **Decision**: `IconHighlight` from `@tabler/icons-react`.
- **Rationale**: Tabler is already the icon set, and this is its
  highlighter-pen glyph.

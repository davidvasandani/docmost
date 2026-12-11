---
title: Editor highlighting (Highlight mark, one-click button)
tags: [editor, tiptap, highlight, toolbar, task:16a7-add-highlighting]
updated: 2026-12-11
---

# Editor highlighting

- **Mark**: `packages/editor-ext/src/lib/highlight.ts` extends
  `@tiptap/extension-highlight`. It is multicolor, with attributes `color`
  (`data-color` plus an inline background) and `colorName`
  (`data-highlight-color-name`). The server reuses this schema, so don't
  change attributes or parse/render rules without a migration plan.
- **Default color**: `DEFAULT_HIGHLIGHT_COLOR` (`#faf594`) and
  `DEFAULT_HIGHLIGHT_COLOR_NAME` (`yellow`). This is the palette Yellow.
  `color-selector.tsx` imports it for its Yellow swatch.
- **`toggleDefaultHighlight()`**: if the selection is fully covered by
  highlight marks of any color (Tiptap's `isMarkActive`), it removes them.
  Otherwise it applies Yellow. `Mod-Shift-h`, the bubble-menu button, and the
  fixed-toolbar button all use it. The `==text==` input and paste rules apply
  Yellow.
- **Dark mode**: only palette `data-color` values have dark-mode rules
  (`apps/client/src/features/editor/styles/highlight.css`). A colorless
  `<mark>` falls back to the browser's yellow. Always create highlights with
  a palette color.
- **UI**: `components/bubble-menu/highlight-button.tsx` (`HighlightButton`) is
  used by `bubble-menu.tsx` and `fixed-toolbar/groups/color-group.tsx`. It
  disables itself when `can().toggleDefaultHighlight()` is false, for example
  inside code.
- **Known gap**: pasting plain-text Markdown `==text==` stays literal. The
  `MarkdownClipboard` converter (marked) has no `==` syntax and skips Tiptap
  paste rules. Fixing it means a marked extension in
  `packages/editor-ext/src/lib/markdown/utils`, which also affects
  server-side import.

See also: [tiptap-gotchas](./tiptap-gotchas.md).

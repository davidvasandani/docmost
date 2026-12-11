# Implementation plan: 16a7-add-highlighting

1. **editor-ext: default highlight** (`packages/editor-ext/src/lib/highlight.ts`)
   - Export the `DEFAULT_HIGHLIGHT_COLOR` (`#faf594`) and
     `DEFAULT_HIGHLIGHT_COLOR_NAME` (`yellow`) constants.
   - Add a `toggleDefaultHighlight` command, and augment Tiptap's `Commands`
     type to declare it.
   - Override `addKeyboardShortcuts` so `Mod-Shift-h` runs
     `toggleDefaultHighlight`.
   - Override `addInputRules` and `addPasteRules` to apply the default
     attributes.
   - Add `highlight.test.ts` covering the command, the shortcut, and the input
     rule.
2. **Client: shared palette constant.** In `color-selector.tsx`, set Yellow's
   value from `DEFAULT_HIGHLIGHT_COLOR`.
3. **Client: `HighlightButton`.** New file
   `components/bubble-menu/highlight-button.tsx`, with
   `highlight-button.test.tsx` covering apply, remove, and `aria-pressed`.
4. **Bubble menu.** Render `HighlightButton` after the inline marks and before
   `ColorSelector`.
5. **Fixed toolbar.** Add `canHighlight` to `use-toolbar-state.ts`. Render
   `HighlightButton` in `color-group.tsx`. Add "Highlight" to the control list
   in `fixed-toolbar.test.tsx`.
6. **Verify.**
   - Run the vitest suites for client and editor-ext.
   - Run `tsc --noEmit` for client and editor-ext.
   - Run the client build.
7. **Review, PR, and merge.**

# Prior knowledge: 16a7-add-highlighting

## Knowledge base search

- There is no project knowledge base in the repository: no `wiki/`, `docs/`, or
  `knowledge/` directory, and `specs/vk/` contains only this task. This is the
  first pipeline task for this repo, so there were no project KB pages to
  recall.
- The Docmost MCP instances that were reachable (`teemay_docs`: space
  "General"; `vasandani_docs`: space "Family OS") hold end-user content, not
  engineering notes about this codebase. I did not search or use them, and
  nothing was written to them.

## What the codebase and git history already establish

- **The Highlight mark exists.** `packages/editor-ext/src/lib/highlight.ts`
  extends `@tiptap/extension-highlight` and adds `color` (written out as
  `data-color` plus an inline background) and `colorName` (written out as
  `data-highlight-color-name`). The client registers it with
  `Highlight.configure({ multicolor: true })` in `extensions.ts`.
- **The palette lives in `color-selector.tsx`.** `HIGHLIGHT_COLORS` has 10
  entries ("Default" plus 9 colors). Yellow is `#faf594`. The popover applies
  a color with `toggleMark("highlight", { color, colorName })`, and "Default"
  calls `unsetHighlight()`.
- **Dark mode.** `styles/highlight.css` maps each palette `data-color` to a
  `light-dark()` background. A colorless `<mark>`, which is what Tiptap's
  default `Mod-Shift-H` and `==text==` rules create, has no Docmost styling.
- **Recent related work.** #2844 refreshed the bubble menu. #2841 added the
  color bar to the text-color button. #2852 and #2853 fixed the fixed-toolbar
  states. The fixed toolbar computes enablement through `safeCan` in
  `use-toolbar-state.ts`, and `fixed-toolbar.test.tsx` checks the enabled and
  disabled state of every control by its aria-label. A new toolbar control
  should be added to that list.
- **Tests.** The client uses vitest with Testing Library and a real
  `@tiptap/core` `Editor` (see `color-selector.test.tsx`). `react-i18next` is
  mocked to the identity function.
- **i18n.** `"Highlight"` already exists in
  `apps/client/public/locales/en-US/translation.json`.

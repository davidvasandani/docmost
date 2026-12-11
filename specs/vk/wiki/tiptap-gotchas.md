---
title: Tiptap command and UI gotchas
tags: [editor, tiptap, testing, task:16a7-add-highlighting]
updated: 2026-12-11
---

# Tiptap gotchas

- **Commands must read the chain's `state`, not `editor.state` or
  `editor.isActive()`.** In `editor.chain().setTextSelection(...).myCommand()`,
  `editor.state` still holds the pre-chain selection. Use the command props
  `({ state, tr, commands })` and helpers like `isMarkActive(state, type)`.
- **Not every editor has every extension.** The static or pre-collab editor
  and test editors may lack an extension. `editor.can().someCommand` is then
  `undefined`. Guard it with `typeof can.x === "function"`, or with
  `safeCan` in `fixed-toolbar/use-toolbar-state.ts`.
- **`isEditorReady(editor)`** requires `editor.isInitialized`, which turns
  true on a `setTimeout(0)` after construction. In component tests, call
  `await waitFor(() => expect(editor.isInitialized).toBe(true))` before
  clicking buttons that guard on it.
- **`isMarkActive` counts text whose marks exclude the mark type** (such as
  inline code) as covered. A selection of highlighted text plus inline code
  therefore reads as "highlighted". This is intended: code can never carry
  the mark.
- **Markdown paste bypasses paste rules.** `MarkdownClipboard` inserts
  converted HTML without `uiEvent: "paste"`, so `addPasteRules` don't run
  for plain-text Markdown pastes.
- **jsdom normalizes inline styles.** `background-color: #faf594` becomes
  `rgb(250, 245, 148)` in `getHTML()`. Assert on mark attrs or `data-*`
  attributes, not exact HTML strings.

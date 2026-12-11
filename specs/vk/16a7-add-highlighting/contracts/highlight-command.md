# Contract: Highlight extension additions (`@docmost/editor-ext`)

## Exports

- `DEFAULT_HIGHLIGHT_COLOR: "#faf594"`
- `DEFAULT_HIGHLIGHT_COLOR_NAME: "yellow"`

## Command `toggleDefaultHighlight(): boolean`

| Selection state | Result |
|---|---|
| Selection not fully covered by highlight marks (`isActive("highlight")` false) | Adds `highlight{color:"#faf594", colorName:"yellow"}` |
| Selection fully covered by highlight marks of any color (`isActive("highlight")` true) | Removes highlight marks from the selection |

## Keyboard shortcut

`Mod-Shift-h` calls `toggleDefaultHighlight()`.

## Input and paste rules

`==text==` produces `highlight{color:"#faf594", colorName:"yellow"}`. This applies to the typing rule, and to the paste rule where Tiptap runs it. The plain-text Markdown clipboard path is not covered (see research.md, Decision 5).

## Unchanged

- The mark name `highlight`.
- Its attributes, parseHTML, and renderHTML.
- `setHighlight`, `toggleHighlight`, and `unsetHighlight`.

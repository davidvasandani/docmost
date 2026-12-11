# Implementation Plan: One-click text highlighting

**Feature dir**: `specs/vk/16a7-add-highlighting/` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/vk/16a7-add-highlighting/spec.md`

## Summary

Add a `toggleDefaultHighlight` command to the shared Highlight extension. If
any highlight is active it removes it; otherwise it applies the Yellow palette
highlight. Bind `Mod-Shift-h` to that command, and point the `==text==` input
and paste rules at the Yellow attributes. Add a `HighlightButton` React
component to both the selection bubble menu and the fixed toolbar's color
group. The document schema does not change.

## Technical Context

**Language/Version**: TypeScript 5, React 18

**Primary Dependencies**:
- Tiptap 3: `@tiptap/core`, `@tiptap/extension-highlight`
- Mantine 8: `ActionIcon`, `Tooltip`
- `@tabler/icons-react` (`IconHighlight`, already a dependency)

**Storage**: N/A. The ProseMirror mark schema is unchanged.

**Testing**: vitest 4 with @testing-library/react (jsdom) in `apps/client`. The
client vitest config aliases `@docmost/editor-ext` to its source.

**Target Platform**: Web client (Docmost editor)

**Project Type**: Web application (pnpm/nx monorepo)

**Performance Goals**: No measurable impact. Adds one `isActive` check per
editor state update, inside the existing `useEditorState` selectors.

**Constraints**:
- The server reuses `@docmost/editor-ext` for its collaboration schema, so
  the mark's attributes and parse/render rules must not change.

**Scale/Scope**:
- 1 extension file
- 1 new component
- 4 edited client files
- 3 test files (2 new, 1 edited)

## Constitution Check

| Principle | Status |
|---|---|
| I. Clarity over cleverness | Pass. One command, one component, both reused by every entry point. |
| II. Test the contract | Pass. Spec FR-001 to FR-009 map to vitest cases (tasks.md). |
| III. Small, reversible steps | Pass. No schema or data change. Reverting the commit restores the old behavior. |
| IV. One MCP contract | N/A |
| V. Settings host scope | N/A |
| VI. Responsive layout state owns chrome | Pass. The bubble-menu button sits inside the existing `!editorToolbarEnabled` branch, and the fixed-toolbar button is inside the toolbar. Visibility uses the `editorToolbar` preference, as the existing marks do. |
| VII. Bundled executables | N/A |
| VIII. Stored documents stay readable | Pass. `addAttributes`, `parseHTML`, and `renderHTML` are untouched. The default color applies only to newly created marks. A test checks that a colorless `<mark>` still parses and renders as before. |

No new dependencies.

## Project Structure

### Documentation (this feature)

```text
specs/vk/16a7-add-highlighting/
├── technical-spec.md
├── prior-knowledge.md
├── implementation-plan.md
├── spec.md
├── plan.md
├── research.md
├── contracts/highlight-command.md
└── tasks.md
```

### Source Code (repository root)

```text
packages/editor-ext/src/lib/highlight.ts               # constants, command, shortcut, input/paste rules
apps/client/src/features/editor/
├── extensions/highlight.test.ts                        # NEW: command, shortcut, input rule, legacy parse
├── components/bubble-menu/
│   ├── highlight-button.tsx                            # NEW: HighlightButton
│   ├── highlight-button.test.tsx                       # NEW
│   ├── bubble-menu.tsx                                 # render HighlightButton
│   └── color-selector.tsx                              # Yellow uses DEFAULT_HIGHLIGHT_COLOR
└── components/fixed-toolbar/
    ├── use-toolbar-state.ts                            # canHighlight
    ├── groups/color-group.tsx                          # render HighlightButton
    └── fixed-toolbar.test.tsx                          # add "Highlight" to the control matrix
```

**Structure Decision**: Follow the existing monorepo layout. Editor behavior
goes in `packages/editor-ext`, so the client and the server share it. UI goes
under `apps/client/src/features/editor/components`.

## Complexity Tracking

None.

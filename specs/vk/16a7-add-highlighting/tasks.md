---
description: "Tasks for one-click text highlighting"
---

# Tasks: One-click text highlighting

**Input**: `specs/vk/16a7-add-highlighting/` (plan.md, spec.md, research.md, contracts/)

**Format**: `[ID] [P?] [Story] Description — file(s)`

## Phase 1: Foundational (blocks all stories)

- [x] T001 [US1,US3] Add `DEFAULT_HIGHLIGHT_COLOR` and `DEFAULT_HIGHLIGHT_COLOR_NAME` and the `toggleDefaultHighlight` command (with a `Commands` type augmentation). Bind `Mod-Shift-h` to the command and point the `==text==` input and paste rules at the default attrs. — `packages/editor-ext/src/lib/highlight.ts`

## Phase 2: Tests for the extension (US3, FR-004/006/007/009)

- [x] T002 [P] [US3] Extension tests:
  - the command applies Yellow, and removes Yellow, Blue, or colorless highlights
  - the Mod-Shift-H shortcut
  - the `==text==` input rule
  - a legacy colorless `<mark>` still parses and renders unchanged

  — `apps/client/src/features/editor/extensions/highlight.test.ts`

## Phase 3: User Story 1 — bubble menu (P1)

- [x] T003 [P] [US1] Create the `HighlightButton` component: `IconHighlight`, Tooltip, `aria-label`/`aria-pressed`, `useEditorState` reading `isActive("highlight")`, `onClick` calling `toggleDefaultHighlight`, and an optional `disabled` prop. — `apps/client/src/features/editor/components/bubble-menu/highlight-button.tsx`
- [x] T004 [P] [US1] Make the Yellow palette entry use `DEFAULT_HIGHLIGHT_COLOR`. — `apps/client/src/features/editor/components/bubble-menu/color-selector.tsx`
- [x] T005 [US1] Render `HighlightButton` after the inline-mark items, before `ColorSelector`. Depends on T003. — `apps/client/src/features/editor/components/bubble-menu/bubble-menu.tsx`
- [x] T006 [P] [US1] Button tests: apply, remove, `aria-pressed` state. Depends on T003. — `apps/client/src/features/editor/components/bubble-menu/highlight-button.test.tsx`

## Phase 4: User Story 2 — fixed toolbar (P2)

- [x] T007 [P] [US2] Add `canHighlight` to `ToolbarState`. — `apps/client/src/features/editor/components/fixed-toolbar/use-toolbar-state.ts`
- [x] T008 [US2] Render `HighlightButton` before `ColorSelector`, disabled when `state.canHighlight === false`. Depends on T003 and T007. — `apps/client/src/features/editor/components/fixed-toolbar/groups/color-group.tsx`
- [x] T009 [US2] Add "Highlight" to the toolbar enablement matrix tests: paragraph enabled, code block disabled, image selected disabled. Depends on T008. — `apps/client/src/features/editor/components/fixed-toolbar/fixed-toolbar.test.tsx`

## Phase 5: Polish and verification

- [x] T010 Run client vitest for the editor feature, plus `tsc --noEmit` for client and editor-ext, plus the client build. — no file changes

## Dependencies

- T001 comes first.
- T002, T003, T004, and T007 can run in parallel.
- T005 and T006 need T003.
- T008 needs T003 and T007.
- T009 needs T008.
- T010 runs last.

## Requirement coverage

| Requirement | Tasks |
|---|---|
| FR-001 | T003, T005, T006 |
| FR-002 | T007, T008, T009 |
| FR-003 | T001, T004, T006 |
| FR-004 | T001, T002, T006 |
| FR-005 | T003, T006 |
| FR-006 | T001, T002 |
| FR-007 | T001, T002 |
| FR-008 | T004, plus the existing `color-selector.test.tsx` |
| FR-009 | T002 |

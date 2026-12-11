import { isMarkActive, markInputRule, markPasteRule } from '@tiptap/core';
import {
  Highlight as TiptapHighlight,
  inputRegex,
  pasteRegex,
  type HighlightOptions,
} from '@tiptap/extension-highlight';

// The palette Yellow. One-click highlighting (toolbar button, Mod-Shift-H and
// the ==text== shortcut) applies it so the result matches the Yellow swatch,
// including its dark-mode styling.
export const DEFAULT_HIGHLIGHT_COLOR = '#faf594';
export const DEFAULT_HIGHLIGHT_COLOR_NAME = 'yellow';

const defaultHighlightAttributes = () => ({
  color: DEFAULT_HIGHLIGHT_COLOR,
  colorName: DEFAULT_HIGHLIGHT_COLOR_NAME,
});

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    defaultHighlight: {
      /**
       * Remove the highlight when the selection is highlighted in any color,
       * otherwise apply the default (Yellow) highlight.
       */
      toggleDefaultHighlight: () => ReturnType;
    };
  }
}

export const Highlight = TiptapHighlight.extend<HighlightOptions>({
  addAttributes() {
    return {
      ...this.parent?.(),
      color: {
        default: null,
        parseHTML: (element) =>
          element.getAttribute('data-color') || element.style.backgroundColor,
        renderHTML: (attributes) => {
          if (!attributes.color) {
            return {};
          }

          return {
            'data-color': attributes.color,
            style: `background-color: ${attributes.color}; color: inherit`,
          };
        },
      },
      colorName: {
        default: null,
        parseHTML: (element) =>
          element.getAttribute('data-highlight-color-name') || null,
        renderHTML: (attributes) => {
          if (!attributes.colorName) {
            return {};
          }
          return {
            'data-highlight-color-name': attributes.colorName.toLowerCase(),
          };
        },
      },
    };
  },

  addCommands() {
    return {
      ...this.parent?.(),
      toggleDefaultHighlight:
        () =>
        ({ state, commands }) => {
          // Read the chain's state, not editor.state, so a preceding
          // setTextSelection in the same chain is respected.
          if (isMarkActive(state, this.type)) {
            return commands.unsetMark(this.name);
          }
          return commands.setMark(this.name, defaultHighlightAttributes());
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      'Mod-Shift-h': () => this.editor.commands.toggleDefaultHighlight(),
    };
  },

  addInputRules() {
    return [
      markInputRule({
        find: inputRegex,
        type: this.type,
        getAttributes: defaultHighlightAttributes,
      }),
    ];
  },

  addPasteRules() {
    return [
      markPasteRule({
        find: pasteRegex,
        type: this.type,
        getAttributes: defaultHighlightAttributes,
      }),
    ];
  },
});

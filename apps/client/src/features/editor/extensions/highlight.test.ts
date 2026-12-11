import { Editor } from "@tiptap/core";
import { StarterKit } from "@tiptap/starter-kit";
import {
  DEFAULT_HIGHLIGHT_COLOR,
  DEFAULT_HIGHLIGHT_COLOR_NAME,
  Highlight,
} from "@docmost/editor-ext";
import { afterEach, describe, expect, it } from "vitest";

const YELLOW = {
  color: DEFAULT_HIGHLIGHT_COLOR,
  colorName: DEFAULT_HIGHLIGHT_COLOR_NAME,
};

let editor: Editor | null = null;

function createEditor(content: string) {
  const element = document.createElement("div");
  document.body.appendChild(element);
  editor = new Editor({
    element,
    extensions: [StarterKit, Highlight.configure({ multicolor: true })],
    content,
  });
  return editor;
}

function highlightMarks(ed: Editor) {
  const marks: Record<string, unknown>[] = [];
  ed.state.doc.descendants((node) => {
    node.marks
      .filter((mark) => mark.type.name === "highlight")
      .forEach((mark) => marks.push(mark.attrs));
  });
  return marks;
}

// Highlighted text runs as [text, attrs] pairs.
function highlightedRuns(ed: Editor) {
  const runs: [string, Record<string, unknown>][] = [];
  ed.state.doc.descendants((node) => {
    const mark = node.marks.find((m) => m.type.name === "highlight");
    if (node.isText && mark) runs.push([node.text ?? "", mark.attrs]);
  });
  return runs;
}

afterEach(() => {
  editor?.destroy();
  editor = null;
  document.body.innerHTML = "";
});

describe("toggleDefaultHighlight", () => {
  it("applies the Yellow palette highlight to unhighlighted text", () => {
    const ed = createEditor("<p>Hello world</p>");
    ed.chain()
      .setTextSelection({ from: 1, to: 6 })
      .toggleDefaultHighlight()
      .run();

    expect(highlightedRuns(ed)).toEqual([["Hello", YELLOW]]);
    expect(ed.getHTML()).toContain('data-highlight-color-name="yellow"');
  });

  it.each([
    ["Yellow", `<mark data-color="#faf594">Hello</mark>`],
    ["Blue", `<mark data-color="#98d8f2">Hello</mark>`],
    ["colorless", `<mark>Hello</mark>`],
  ])("removes a %s highlight", (_name, html) => {
    const ed = createEditor(`<p>${html} world</p>`);
    ed.chain()
      .setTextSelection({ from: 1, to: 6 })
      .toggleDefaultHighlight()
      .run();

    expect(highlightMarks(ed)).toEqual([]);
  });

  it("removes highlights of mixed colors that cover the whole selection", () => {
    const ed = createEditor(
      `<p><mark data-color="#98d8f2">Hel</mark><mark data-color="#ffc6c2">lo</mark> world</p>`,
    );
    ed.chain()
      .setTextSelection({ from: 1, to: 6 })
      .toggleDefaultHighlight()
      .run();

    expect(highlightMarks(ed)).toEqual([]);
  });

  it("applies Yellow across a partly highlighted selection", () => {
    const ed = createEditor(
      `<p><mark data-color="#98d8f2">Hello</mark> world</p>`,
    );
    ed.chain()
      .setTextSelection({ from: 1, to: 12 })
      .toggleDefaultHighlight()
      .run();

    expect(highlightedRuns(ed)).toEqual([["Hello world", YELLOW]]);
  });
});

describe("text that cannot carry a highlight", () => {
  // Inline code excludes every other mark, so a highlight can never be added
  // to it. A selection whose highlightable text is all highlighted counts as
  // highlighted (Tiptap's isActive semantics, same as Bold/Italic): the
  // toggle removes the highlight rather than "applying" Yellow to code.
  const content = `<p><mark data-color="#98d8f2">Hello</mark><code>x</code></p>`;

  it("treats the selection as highlighted and removes the highlight", () => {
    const ed = createEditor(content);
    ed.commands.setTextSelection({ from: 1, to: 7 });
    expect(ed.isActive("highlight")).toBe(true);

    ed.commands.toggleDefaultHighlight();
    expect(highlightMarks(ed)).toEqual([]);
  });

  it("never adds a highlight to inline code", () => {
    const ed = createEditor(content);
    ed.chain()
      .setTextSelection({ from: 1, to: 7 })
      .toggleDefaultHighlight()
      .toggleDefaultHighlight()
      .run();

    expect(highlightedRuns(ed)).toEqual([["Hello", YELLOW]]);
  });
});

describe("Mod-Shift-H", () => {
  function pressShortcut(ed: Editor) {
    ed.view.someProp("handleKeyDown", (handler) =>
      handler(
        ed.view,
        new KeyboardEvent("keydown", {
          key: "h",
          code: "KeyH",
          // jsdom is not a Mac, so Mod maps to Ctrl.
          ctrlKey: true,
          shiftKey: true,
        }),
      ),
    );
  }

  it("toggles the default highlight on and off", () => {
    const ed = createEditor("<p>Hello world</p>");
    ed.commands.setTextSelection({ from: 1, to: 6 });

    pressShortcut(ed);
    expect(highlightMarks(ed)).toEqual([YELLOW]);

    pressShortcut(ed);
    expect(highlightMarks(ed)).toEqual([]);
  });
});

describe("==text== input rule", () => {
  it("produces the Yellow palette highlight", () => {
    const ed = createEditor("<p></p>");
    ed.commands.setTextSelection(1);
    const text = "==Hello=";
    ed.commands.insertContent(text);
    const { from } = ed.state.selection;
    ed.view.someProp("handleTextInput", (handler) =>
      handler(ed.view, from, from, "=", () =>
        ed.state.tr.insertText("=", from),
      ),
    );

    expect(ed.state.doc.textContent).toBe("Hello");
    expect(highlightedRuns(ed)).toEqual([["Hello", YELLOW]]);
  });
});

describe("stored documents", () => {
  it("keeps parsing and rendering a colorless highlight unchanged", () => {
    const ed = createEditor("<p><mark>legacy</mark></p>");

    expect(ed.getHTML()).toBe("<p><mark>legacy</mark></p>");
    expect(highlightMarks(ed)).toEqual([
      expect.objectContaining({ colorName: null }),
    ]);
    expect(highlightMarks(ed)[0].color).toBeFalsy();
  });
});

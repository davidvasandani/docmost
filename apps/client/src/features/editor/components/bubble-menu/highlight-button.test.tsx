import { MantineProvider } from "@mantine/core";
import { Editor } from "@tiptap/core";
import { StarterKit } from "@tiptap/starter-kit";
import {
  DEFAULT_HIGHLIGHT_COLOR,
  DEFAULT_HIGHLIGHT_COLOR_NAME,
  Highlight,
} from "@docmost/editor-ext";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { HighlightButton } from "./highlight-button";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (label: string) => label }),
}));

const editors: Editor[] = [];

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }));
});

afterEach(() => {
  cleanup();
  editors.splice(0).forEach((editor) => editor.destroy());
  vi.unstubAllGlobals();
});

async function setup(content: string, selection: { from: number; to: number }) {
  const element = document.createElement("div");
  document.body.appendChild(element);
  const editor = new Editor({
    element,
    extensions: [StarterKit, Highlight.configure({ multicolor: true })],
    content,
  });
  editors.push(editor);
  // The button acts only once the editor has emitted "create".
  await waitFor(() => expect(editor.isInitialized).toBe(true));
  editor.commands.setTextSelection(selection);

  render(
    <MantineProvider env="test">
      <HighlightButton editor={editor} activeClassName="is-active" />
    </MantineProvider>,
  );
  return { editor, button: screen.getByRole("button", { name: "Highlight" }) };
}

function highlightAttrs(editor: Editor) {
  const attrs: Record<string, unknown>[] = [];
  editor.state.doc.descendants((node) => {
    node.marks
      .filter((mark) => mark.type.name === "highlight")
      .forEach((mark) => attrs.push(mark.attrs));
  });
  return attrs;
}

it("applies the Yellow highlight and shows as pressed", async () => {
  const { editor, button } = await setup("<p>Hello world</p>", {
    from: 1,
    to: 6,
  });
  expect(button.getAttribute("aria-pressed")).toBe("false");

  act(() => {
    fireEvent.click(button);
  });

  expect(highlightAttrs(editor)).toEqual([
    { color: DEFAULT_HIGHLIGHT_COLOR, colorName: DEFAULT_HIGHLIGHT_COLOR_NAME },
  ]);
  expect(button.getAttribute("aria-pressed")).toBe("true");
  expect(button.classList.contains("is-active")).toBe(true);
});

it("removes a highlight of any color", async () => {
  const { editor, button } = await setup(
    `<p><mark data-color="#98d8f2">Hello</mark> world</p>`,
    { from: 1, to: 6 },
  );
  expect(button.getAttribute("aria-pressed")).toBe("true");

  act(() => {
    fireEvent.click(button);
  });

  expect(highlightAttrs(editor)).toEqual([]);
  expect(button.getAttribute("aria-pressed")).toBe("false");
});

it.each([
  ["a code block", "<pre><code>const a = 1;</code></pre>", { from: 1, to: 6 }],
  [
    "an inline code span",
    "<p><code>inline</code> text</p>",
    { from: 1, to: 7 },
  ],
])("is disabled inside %s", async (_case, content, selection) => {
  const { editor, button } = await setup(content, selection);

  expect(button.hasAttribute("disabled")).toBe(true);
  expect(editor.can().toggleDefaultHighlight()).toBe(false);
});

import { FC, useEffect, useState } from "react";
import type { Editor } from "@tiptap/react";
import { ColorSelector } from "@/features/editor/components/bubble-menu/color-selector";
import { HighlightButton } from "@/features/editor/components/bubble-menu/highlight-button";
import classes from "../fixed-toolbar.module.css";
import type { ToolbarState } from "../use-toolbar-state";

interface Props {
  editor: Editor | null;
  state: ToolbarState | null;
}

export const ColorGroup: FC<Props> = ({ editor, state }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <HighlightButton
        editor={editor}
        variant="subtle"
        activeClassName={classes.active}
        disabled={state?.canHighlight === false}
        tooltipWithinPortal
      />
      <ColorSelector
        editor={editor}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        disabled={state?.canColor === false}
        tooltipWithinPortal
      />
    </>
  );
};

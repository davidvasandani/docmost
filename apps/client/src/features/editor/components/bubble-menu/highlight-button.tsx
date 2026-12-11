import { FC } from "react";
import { ActionIcon, Tooltip } from "@mantine/core";
import { IconHighlight } from "@tabler/icons-react";
import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { useTranslation } from "react-i18next";
import { isEditorReady } from "@docmost/editor-ext";
import clsx from "clsx";

interface HighlightButtonProps {
  editor: Editor | null;
  /** Classes for the button and its active state, from the host menu. */
  className?: string;
  activeClassName?: string;
  variant?: "default" | "subtle";
  disabled?: boolean;
  tooltipWithinPortal?: boolean;
}

/**
 * One-click highlighter: applies the default (Yellow) highlight, or removes
 * the highlight when the selection is already highlighted in any color.
 */
export const HighlightButton: FC<HighlightButtonProps> = ({
  editor,
  className,
  activeClassName,
  variant = "default",
  disabled,
  tooltipWithinPortal = false,
}) => {
  const { t } = useTranslation();

  const isActive = useEditorState({
    editor,
    selector: (ctx) => !!ctx.editor?.isActive("highlight"),
  });

  return (
    <Tooltip
      label={t("Highlight")}
      withArrow
      withinPortal={tooltipWithinPortal}
    >
      <ActionIcon
        variant={variant}
        color={variant === "subtle" ? "dark" : undefined}
        size="md"
        aria-label={t("Highlight")}
        aria-pressed={!!isActive}
        disabled={disabled}
        className={clsx(
          className,
          activeClassName && { [activeClassName]: isActive },
        )}
        onClick={() => {
          if (!isEditorReady(editor)) return;
          editor.chain().focus().toggleDefaultHighlight().run();
        }}
      >
        <IconHighlight size={16} stroke={2} />
      </ActionIcon>
    </Tooltip>
  );
};

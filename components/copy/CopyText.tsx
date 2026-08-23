import { createElement, type HTMLAttributes } from "react";
import { copy, type CopyId } from "@/content/copy";

type Props = HTMLAttributes<HTMLElement> & {
  as?: keyof React.JSX.IntrinsicElements;
  copyId: CopyId;
};

export function CopyText({ as = "span", copyId, ...props }: Props) {
  return createElement(as, { ...props, "data-copy-id": copyId }, copy(copyId));
}

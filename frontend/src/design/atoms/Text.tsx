import { cn } from "@/lib/utils";
import { FC, HTMLAttributes } from "react";

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {}

const Text: FC<TextProps> = ({ className, children, ...props }) => {
  return (
    <p className={cn("text-sm text-gray-700", className)} {...props}>
      {children}
    </p>
  );
};

export default Text;

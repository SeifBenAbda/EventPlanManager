import { cn } from "@/lib/utils";
import { FC, HTMLAttributes } from "react";

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: "h1" | "h2" | "h3" | "h4" | "h5";
}

const Heading: FC<HeadingProps> = ({ level = "h3", className, children, ...props }) => {
  const Component = level;
  return (
    <Component className={cn("font-bold", className)} {...props}>
      {children}
    </Component>
  );
};

export default Heading;

import { Button as ShadCNButton } from "@/components/ui/button";
import React, { forwardRef } from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "secondary" | "ghost" | "default" | "destructive" | "outline" | "link" | null | undefined;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ children, onClick, className, variant }, ref) => {
  return (
    <ShadCNButton
      ref={ref}
      onClick={onClick}
      className={`${className} select-none`} // Add select-none class
      variant={variant}
    >
      {children}
    </ShadCNButton>
  );
});

Button.displayName = "Button";

export default Button;
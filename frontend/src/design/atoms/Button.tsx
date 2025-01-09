import { Button as ShadCNButton } from "@/components/ui/button";
import React, { forwardRef } from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ children, onClick, className }, ref) => {
  return (
    <ShadCNButton ref={ref} onClick={onClick} className={className}>
      {children}
    </ShadCNButton>
  );
});

Button.displayName = "Button";

export default Button;
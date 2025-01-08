import { Button as ShadCNButton } from "@/components/ui/button"
import React from "react"

interface ButtonProps {
    children: React.ReactNode;
    onClick: () => void;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className }) => {
    return (
        <ShadCNButton onClick={onClick} className={className}>
            {children}
        </ShadCNButton>
    );
};

export default Button;
import React from "react";

interface TitleProps {
  children: React.ReactNode;
  level?: "h1" | "h2" | "h3" | "h4" | "h5";
  className?: string;
}

const Title: React.FC<TitleProps> = ({ children, level = "h3", className }) => {
  const Heading = level;
  return <Heading className={className}>{children}</Heading>;
};

export default Title;

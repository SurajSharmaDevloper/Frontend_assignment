import type { ReactNode, HTMLAttributes } from "react";
import "./Card.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  variant?: "default" | "outlined" | "elevated";
}

const Card = ({
  children,
  padding = "md",
  variant = "default",
  className = "",
  ...props
}: CardProps) => {
  return (
    <div
      className={`app-card app-card--${padding} app-card--${variant} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

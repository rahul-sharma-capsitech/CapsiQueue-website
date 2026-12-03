import React from "react";
import "../Assets/css/button.css";

type ButtonVariant = "dark" | "teal" | "light";

export interface ButtonProps
    extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
    children: React.ReactNode;
    /** Optional icon (svg, lucide icon, <img/>…). No icon -> text only. */
    icon?: React.ReactNode;
    iconPosition?: "left" | "right";
    /** CSS padding, e.g. "14px 28px" */
    padding?: string;
    /** CSS font-size, e.g. "16px" or 16 */
    fontSize?: string | number;
    variant?: ButtonVariant;
}

/**
 * Usage
 *   <Button variant="teal" icon={<SendIcon />} padding="16px 32px" fontSize="16px">Book a Demo</Button>
 *   <Button variant="dark" icon={<PlusIcon />} iconPosition="left" padding="22px 48px" fontSize={22}>Add Customer</Button>
 *   <Button variant="light" icon={<ChevronRight />} padding="22px 48px" fontSize={22}>Serve Next</Button>
 *   <Button variant="light" padding="14px 28px" fontSize={14}>Download App</Button>
 */
export default function Button({
    children,
    icon,
    iconPosition = "right",
    padding = "14px 28px",
    fontSize = "16px",
    variant = "dark",
    className = "",
    style,
    ...rest
}: ButtonProps) {
    return (
        <button
            type="button"
            className={`btn btn--${variant} ${className}`.trim()}
            style={{
                padding,
                fontSize: typeof fontSize === "number" ? `${fontSize}px` : fontSize,
                ...style,
            }}
            {...rest}
        >
            {icon && iconPosition === "left" && (
                <span className="btn__icon" aria-hidden="true">{icon}</span>
            )}
            <span className="btn__label">{children}</span>
            {icon && iconPosition === "right" && (
                <span className="btn__icon" aria-hidden="true">{icon}</span>
            )}
        </button>
    );
}
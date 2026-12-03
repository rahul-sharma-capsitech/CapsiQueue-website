import type { HTMLAttributes, PropsWithChildren } from "react";
import "./Container.css";

export type ContainerProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

/**
 * Reusable responsive page container that centers content and enforces
 * consistent maximum width (1872px) and horizontal padding across sections.
 *
 * Usage:
 *   <Container>
 *     <h1>Welcome to Our Website</h1>
 *   </Container>
 */
export default function Container({
  children,
  className = "",
  ...rest
}: ContainerProps) {
  const classes = className ? `cq-container ${className}` : "cq-container";

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

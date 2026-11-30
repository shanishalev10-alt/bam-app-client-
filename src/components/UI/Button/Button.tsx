import React, { ReactNode } from "react";
import styles from "./Button.module.css";

const Button: React.FC<{
  type?: "button" | "submit" | "reset" | undefined;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}> = (props) => {
  return (
    <button
      type={props.type || "button"}
      className={styles.button + ` ${props.className}`}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
};

export default Button;

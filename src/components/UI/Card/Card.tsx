import React,{ ReactNode } from "react";
import styles from "./Card.module.css";

const Card:React.FC<{
  className:string,
  children: ReactNode
}> = (props) => {
  const classes = styles.card + " " + props.className;

  return <div className={classes}>{props.children}</div>;
};
export default Card;

import ReactDom from "react-dom";
import Card from "../Card/Card";
import classes from "./PopUp.module.css";
import { FC, ReactNode } from "react";

const PopUp: FC<{ children: ReactNode; onClosePopup: () => void }> = (props) => {
  return ReactDom.createPortal(
    <div className={classes["dark-background"]} onClick={props.onClosePopup}>
      <Card className={classes.popup}>{props.children}</Card>
    </div>,
    document.getElementById("overlay-root") as HTMLDivElement
  );
};

export default PopUp;

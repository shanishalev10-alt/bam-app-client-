import React, { useState } from "react";
import classes from "./BamRequest.module.css";
import BamRequestInfo from "./BamRequestInfo/BamRequestInfo";
import { FilterOptions } from "../../../../models/types";

const BamRequest: React.FC<{
  id: string;
  date: Date;
  type: string;
  owner?: string;
  details?: string;
  status?: "אושר" | "נדחה";
  filters: FilterOptions;
}> = (props) => {
  const [isInfo, setIsInfo] = useState(false);

  return !isInfo ? (
    <div
      className={classes.request}
      onClick={() => {
        setIsInfo(true);
      }}
    >
      <p className={classes.wordwrap}>{props.type}</p>
      {props.details && <p className={classes.wordwrap}>{props.details}</p>}
      {props.owner && <p className={classes.wordwrap}>{props.owner}</p>}
      {props.status && <p>{props.status}</p>}
      <p>{`${props.date}`}</p>
    </div>
  ) : (
    <BamRequestInfo
      onClosePopup={() => {
        setIsInfo(false);
      }}
      filters={props.filters}
      id={props.id}
    />
  );
};
export default BamRequest;

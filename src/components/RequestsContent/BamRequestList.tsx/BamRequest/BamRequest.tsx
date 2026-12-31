import React, { useState } from "react";
import classes from "./BamRequest.module.css";
import BamRequestInfo from "../BamRequestInfo/BamRequestInfo";
import { FilterOptions } from "../../../../models/types";
import { useLocation } from "react-router-dom";

const MAX_CHARS = 20

const BamRequest: React.FC<{
  id: string;
  date: Date;
  type: string;
  owner?: string;
  details?: string;
  status?: "פתוח" | "סגור";
  approved?: "אושר" | "נדחה";
  filters: FilterOptions;
}> = (props) => {
  const [isInfo, setIsInfo] = useState(false);
  const location = useLocation();

  return !isInfo ? (
    <div
      className={classes.request}
      onClick={() => {
        setIsInfo(true);
      }}
    >
      <p className={classes.wordwrap}>{props.type}</p>
      {location.pathname === "/myRequests" && (
        <p className={classes.wordwrap}>
          {props.details && `${props.details.slice(0, MAX_CHARS).trim()}${props.details.length > MAX_CHARS ? "..." : ""}`}
        </p>
      )}
      {props.owner && <p className={classes.wordwrap}>{props.owner}</p>}
      {props.approved && props.status === "סגור" && <p>{props.approved}</p>}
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

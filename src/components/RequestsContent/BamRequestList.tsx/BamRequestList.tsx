import { FC, useContext, useEffect } from "react";
import BamRequest from "./BamRequest/BamRequest";
import LoadingSpinner from "../../UI/LoadingSpinner/LoadingSpinner"
import classes from "./BamRequestsList.module.css";
import RequestContext from "../../../store/request-context";
import { useLocation } from "react-router-dom";
import { FilterOptions } from "../../../models/types";

const BamRequestList:FC<{filters:FilterOptions}> = (props) => {
  const location = useLocation();
  const isAllRequests = location.pathname === "/allRequests";
  const queryParams = new URLSearchParams(location.search);
  const isHistory = queryParams.get("status") ?? false;
  const { requests, isLoading} = useContext(RequestContext);


  let requestElements = requests.map((request, index) => (
    <BamRequest
      id={request.id}
      type={request.type}
      owner={request.owner}
      date={request.date}
      details={request.details || ""}
      key={index}
      filters={props.filters}
    />
  ));
  return (
    <>
      <div className={classes.bar}>
        <p>סוג</p>
        {!isAllRequests && <p>פירוט</p>}
        {isAllRequests && <p>מא מגיש הבקשה</p>}
        <p>תאריך</p>
        {isHistory === "סגור" && <p>סטטוס</p>}
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : requests[0]?.id ? (
        <div className={classes.requests}>{requestElements}</div>
      ) : (
        <p>אין בקשות מתאימות</p>
      )}
    </>
  );
};

export default BamRequestList;

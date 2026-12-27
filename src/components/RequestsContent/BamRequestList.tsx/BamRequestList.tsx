import { FC, useContext, useEffect } from "react";
import BamRequest from "./BamRequest/BamRequest";
import LoadingSpinner from "../../UI/LoadingSpinner/LoadingSpinner";
import classes from "./BamRequestsList.module.css";
import RequestContext from "../../../store/request-context";
import { useLocation } from "react-router-dom";
import { FilterOptions } from "../../../models/types";
import Button from "../../UI/Button/Button";

const BamRequestList: FC<{ filters: FilterOptions }> = (props) => {
  const location = useLocation();
  const isAllRequests = location.pathname === "/allRequests";
  const isHistory = props.filters.status === "סגור";
  const { requests, isLoading } = useContext(RequestContext);

  console.log(requests);

  let requestElements = requests.map((request, index) => (
    <BamRequest
      id={request.id}
      type={request.type}
      owner={request.owner}
      date={request.date}
      details={request.details || ""}
      approved={request.approved ? "אושר" : "נדחה"}
      status={request.status}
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
        {isHistory && <p>סטטוס</p>}
        <p>תאריך</p>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : requests[0]?.id ? (
        <>
          <div className={classes.requests}>{requestElements}</div>
          {isLoading && <LoadingSpinner />}
        </>
      ) : (
        <p>אין בקשות מתאימות</p>
      )}
    </>
  );
};

export default BamRequestList;

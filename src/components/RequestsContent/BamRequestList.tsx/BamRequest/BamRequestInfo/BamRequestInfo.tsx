import classes from "./BamRequestInfo.module.css";
import PopUp from "../../../../UI/PopUp/PopUp";
import { FC, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "../../../../UI/Button/Button";
import RequestContext from "../../../../../store/request-context";
import LoadingSpinner from "../../../../UI/LoadingSpinner/LoadingSpinner";
import { FilterOptions, IRequestInfo } from "../../../../../models/types";
import exit from "../../../../../media/img/cross.png";

const BamRequestInfo: FC<{ onClosePopup: () => void; id: string; filters: FilterOptions }> = (props) => {
  const [requestInfo, setRequestInfo] = useState<IRequestInfo>();
  const [error, setError] = useState("");
  const [showReject, setShowReject] = useState(false);
  const detailsRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const { getRequest, replyToRequest } = useContext(RequestContext);
  const isAllowResponse = location.pathname === "/allRequests" && props.filters.status === "פתוח";

  const getRequestHandler = useCallback(async () => {
    const { request, error } = await getRequest(props.id);

    if (request) {
      setRequestInfo(request);
    } else {
      setError(error);
    }

    console.log(request, error);
  }, [getRequest]);

  useEffect(() => {
    getRequestHandler();
  }, [getRequestHandler]);

  const answerRequest = (approved: boolean, refusalReason?: string | undefined) => {
    if (refusalReason || !approved) {
      if (refusalReason) {
        replyToRequest(props.id, { approved: false, refusalReason });
      } else {
        replyToRequest(props.id, { approved: false });
      }
      console.log("denied");
    } else {
      console.log("approved");
      replyToRequest(props.id, { approved: true });
    }
  };

  const rejectClickHandler = () => {
    if (!showReject) {
      setShowReject(true);
    } else {
      answerRequest(false);
    }
  };

  const date = new Date(requestInfo?.date || "");
  const dateStr = `${date.getDate()}/${date.getMonth()}/${date.getFullYear()}`;

  return (
    <PopUp onClosePopup={props.onClosePopup}>
      <section className={classes.content}>
        <h1>פרטי התקלה</h1>
        <img src={exit} alt="exit" className={classes.exit} onClick={props.onClosePopup} />
        {error ? (
          <p>{`error`}</p>
        ) : requestInfo ? (
          <>
            <div className={classes["row-align"]}>
              <label>
                סוג: <p>{requestInfo.type}</p>
              </label>
              <label>
                תאריך: <p>{`${dateStr}`}</p>
              </label>
              <label>
                סטטוס:
                <p>
                  {requestInfo.status === "סגור"
                    ? `${requestInfo.approved ? "אושרה" : "נדחתה"}`
                    : requestInfo.status}
                </p>
              </label>
            </div>
            <label>
              פירוט: <p>{requestInfo.details}</p>
            </label>
            <div className={classes["row-align"]}>
              <label>
                שם היוזר: <p>{requestInfo.owner.name}</p>
              </label>
              <label>
                אימייל היוזר: <p>{requestInfo.owner.email}</p>
              </label>
              <label>
                מספר אישי יוזר: <p>{requestInfo.owner.personalNumber}</p>
              </label>
            </div>
            {isAllowResponse && (
              <>
                {showReject && (
                  <div className={classes["center-align"]}>
                    <label className={classes.details}>
                      נימוק הדחייה: <textarea  name="" id="rejection-details" />
                    </label>
                  </div>
                )}
                <div className={classes["center-align"]}>
                  <button className={classes.reject} onClick={rejectClickHandler}>
                    דחייה
                  </button>
                  {!showReject && (
                    <Button
                      onClick={() => {
                        answerRequest(true);
                      }}
                    >
                      אישור
                    </Button>
                  )}
                </div>
              </>
            )}
          </>
        ) : (
          <LoadingSpinner />
        )}
      </section>
    </PopUp>
  );
};

export default BamRequestInfo;

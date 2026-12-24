import { useCallback, useContext, useEffect, useRef, useState } from "react";
import BamRequestList from "./BamRequestList.tsx/BamRequestList";
import RequestForm from "./RequestForm";
import Button from "../UI/Button/Button";
import classes from "./RequestsContent.module.css";
import FilterBar from "./FilterBar/FilterBar";
import { FilterOptions } from "../../models/types";
import { useLocation } from "react-router-dom";
import RequestContext from "../../store/request-context";

const RequestContent = () => {
  const [isAddRequest, setIsAddRequest] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({sortBy:"desc",status:"פתוח"});
 const  location = useLocation()
 const {getAllRequests, getMyRequests} = useContext(RequestContext)

  useEffect(() => {
    if (location.pathname === "/allRequests") {
      getAllRequests(filters|| {});
    } else {
      getMyRequests(filters|| {});
    }
  }, [location, getAllRequests, getMyRequests, filters]);

  return (
    <section className={classes["requests-page"]}>
      {location.pathname === "/myRequests" && (!isAddRequest ? (
        <Button
          onClick={() => {
            setIsAddRequest(true);
          }}
        >
          בקשה חדשה
        </Button>
      ) : (
        <RequestForm
          onCloseForm={() => {
            setIsAddRequest(false);
          }}
        />
      ))}

      <FilterBar onSetFilters={setFilters}/>
      <BamRequestList filters={filters}/>
    </section>
  );
};

export default RequestContent;

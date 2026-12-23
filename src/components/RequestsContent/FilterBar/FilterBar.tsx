import { useLocation } from "react-router-dom";
import classes from "./FilterBar.module.css";
import React, { FC, useEffect, useState, useRef } from "react";
import { FilterOptions } from "../../../models/types";
import Button from "../../UI/Button/Button";
import DateRangePicker from "daterangepicker";
import "daterangepicker/daterangepicker.css";

const FilterBar: FC<{ onSetFilters: (filterOptions: FilterOptions) => void }> = (props) => {
  const location = useLocation();
  const isAllRequests = location.pathname === "/allRequests";
  const [status, setStatus] = useState<string | undefined>("פתוח");
  const [approved, setApproved] = useState<boolean | undefined>();
  const [type, setType] = useState<string | undefined>();
  const [ownerNumber, setOwnerNumber] = useState<string | undefined>();
  const [sortBy, setSortBy] = useState<string>("asc");
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      const picker = new DateRangePicker(
        dateInputRef.current,
        {
          singleCalendar: false,
          showDropdowns: true,
          locale: { format: "DD-MM-YYYY" }
        },
        (start, end) => {
          const endDateStr = new Date(end.format("YYYY-MM-DD")).setHours(0, 0, 0, 0);
          const startDateStr = new Date(start.format("YYYY-MM-DD")).setHours(0, 0, 0, 0);
          setEndDate(new Date(endDateStr));
          setStartDate(new Date(startDateStr));
        }
      );
      return () => picker.remove();
    }
    return;
  }, []);

  const statusChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === "all") {
      setStatus(undefined);
    } else {
      if (event.target.value === "פתוח") {
        setApproved(undefined);
      }
      setStatus(event.target.value);
    }
    console.log(event.target.value);
  };

  const approvedChangeHandler = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value === "all") {
      setApproved(undefined);
    } else {
      setApproved(event.target.value ==="true" ? true : false);
    }
  };

  const typeChangeHandler = (event: React.ChangeEvent<HTMLSelectElement>) => {
    console.log(event.target.value);
    if (event.target.value === "all") {
      setType(undefined);
    } else {
      setType(event.target.value);
    }
  };

  const ownerChangeEvent = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === "") {
      setOwnerNumber(undefined);
    } else {
      setOwnerNumber(event.target.value);
    }
  };

  const sortChangeHandler = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const sortString = event.target.value === "מהישן לחדש" ? "asc" : "desc";
    setSortBy(sortString);
  };

  useEffect(() => {
    const filters: any = {
      sortBy,
      status,
      type,
      owner: ownerNumber,
      startDate,
      endDate, //handle date,
      approved
    };
    console.log(filters);
    Object.keys(filters).forEach((key) => filters[key] === undefined && delete filters[key]);
    props.onSetFilters(filters);
    console.log("in")
  }, [sortBy, status, type, ownerNumber, startDate, endDate, approved]);

  return (
    <form className={classes.form}>
      <fieldset>
        <div className={classes["fieldset__inner"]}>
          <label htmlFor="open-radio">
            <input
              className={classes.input}
              type="radio"
              name="group-1"
              value="פתוח"
              id="open-radio"
              defaultChecked
              onChange={statusChangeHandler}
            />
            פתוחות
          </label>
          <label htmlFor="closed-radio">
            <input
              className={classes.input}
              type="radio"
              name="group-1"
              value="סגור"
              id="closed-radio"
              onChange={statusChangeHandler}
            />
            סגורות
          </label>
        </div>
      </fieldset>

      <div className={classes["main-filters"]}>
        <label>
          סוג הבקשה
          <select id="type" onChange={typeChangeHandler} defaultValue={"all"}>
            <option value="all">הכל</option>
            <option value="השחרה">השחרה</option>
            <option value="אישור כניסה">אישור כניסה</option>
            <option value="קידוד חוגר">קידוד חוגר</option>
            <option value="חתימת טופס שוס">חתימת טופס שוס</option>
          </select>
        </label>
        <label>
          תאריכים
          <input ref={dateInputRef} type="text" placeholder="בחר תאריכים" />
        </label>
        {status === "סגור" && (
          <label>
            מצב הבקשה
            <select defaultValue={"all"} onChange={approvedChangeHandler}>
              <option value="all">הכל</option>
              <option value="true">אושרה</option>
              <option value="false">נדחתה</option>
            </select>
          </label>
        )}
        {isAllRequests && (
          <label>
            מא מגיש הבקשה
            <input id="owner" type="number" onChange={ownerChangeEvent} />
          </label>
        )}
        <label>
          <select id="sort" onChange={sortChangeHandler}>
            <option value="מהחדש לישן">מהחדש לישן</option>
            <option value="מהישן לחדש">מהישן לחדש</option>
          </select>
        </label>
      </div>
    </form>
  );
};

export default FilterBar;

import { type Dispatch, type FC, type SetStateAction, useContext } from "react";
import RequestContext from "../../../store/request-context";
import classes from "./PaginationBar.module.css";
import backPic from "../../../media/img/arrow.png";
import forwordPic from "../../../media/img/arrow-back.png";
import type { FilterOptions } from "../../../models/types";

const DOC_LIMIT = 50

const PaginationBar: FC<{ filters: FilterOptions; setFilters:Dispatch<SetStateAction<FilterOptions>> }> = ({
  filters,
  setFilters
}) => {
  const { docCount } = useContext(RequestContext);
  const currentPage = (Number(filters.skip) || 0) + 1;
  const lastPage = Math.ceil(docCount / (filters.limit || DOC_LIMIT)) || 1;
  const canGoNext = currentPage < lastPage;
  const canGoBack = currentPage > 1;

  const nextPageHandler = () => {
    if (canGoNext) {
      setFilters((prev: FilterOptions) => {
        return { ...prev, skip: currentPage };
      });
    }
  };

  const prevPageHandler = () => {
    if (canGoBack) {
      setFilters((prev) => {
        return { ...prev, skip: currentPage - 2 };
      });
    }
  };

  return (
    <section className={classes.bar}>
      <fieldset>
        <img
          src={backPic}
          alt="next"
          onClick={nextPageHandler}
          className={canGoNext ? "" : classes.disabled}
        />
        <span>
          {currentPage}/{lastPage}
        </span>
        <img
          src={forwordPic}
          alt="previous"
          className={`${classes.previous} ${canGoBack ? "" : classes.disabled}`}
          onClick={prevPageHandler}
        />
      </fieldset>
    </section>
  );
};

export default PaginationBar;

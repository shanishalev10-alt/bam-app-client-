import { NavLink } from "react-router-dom";

import AuthContext from "../../store/auth-context";

import classes from "./MainNavigation.module.css";
import { useContext } from "react";
import api from "../../api/api";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const MainNavigation = () => {
  const authCtx = useContext(AuthContext);

  const logoutHandler = async () => {
    try {
      await api.post(`${baseUrl}/users/logout`);
      authCtx.logout();
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <header className={classes.header}>
      <nav>
        <ul>
          <li>
            <NavLink to="/profile">
              <div className={classes.profile}></div>
            </NavLink>
          </li>
          <li>
            <NavLink to="/myRequests" className={({ isActive }) => (isActive ? classes.active : "")}>
              <div className={classes.g}>הבקשות שלי</div>
            </NavLink>
          </li>
          {authCtx.userInfo?.isAdmin && (
            <li>
              <NavLink to="/allRequests" className={({ isActive }) => (isActive ? classes.active : "")}>
                <div className={classes.g}>כל הבקשות</div>
              </NavLink>
            </li>
          )}
          <li>
            <button onClick={logoutHandler}>יציאה</button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default MainNavigation;

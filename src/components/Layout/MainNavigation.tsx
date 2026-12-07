import { Link } from "react-router-dom";

import AuthContext from "../../store/auth-context";

import classes from "./MainNavigation.module.css";
import { useContext } from "react";

const MainNavigation = () => {
  const authCtx = useContext(AuthContext);

  return (
    <header className={classes.header}>
      <nav>
        <ul>
          <li>
            <Link to="/profile">
              <div className={classes.profile}></div>
            </Link>
          </li>
          <li>
            <button onClick={authCtx.logout}>Logout</button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default MainNavigation;

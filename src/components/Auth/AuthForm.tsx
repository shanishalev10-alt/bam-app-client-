import React, { useRef, useState, useContext } from "react";
import api from "../../api/api";
import AuthContext from "../../store/auth-context";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../UI/LoadingSpinner/LoadingSpinner"

import classes from "./AuthForm.module.css";
import coverPic from "../../media/img/cover.webp";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const AuthForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const authCtx = useContext(AuthContext);

  const passwordRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const personalNumberRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const switchAuthModeHandler = () => {
    setIsLogin((prevState) => !prevState);
    setError(null);
    setIsLoading(false);
  };

  const submitHandler = async (event: React.SubmitEvent) => {
    event.preventDefault();
    const email = emailRef.current ? emailRef.current.value : "";
    const password = passwordRef.current ? passwordRef.current.value : "";
    const name = nameRef.current ? nameRef.current.value : "";
    const personalNumber = personalNumberRef.current ? personalNumberRef.current.value : "";

    //add validation

    setIsLoading(true);
    let url: string;
    let userInfo:
      | { email: string; password: string }
      | { name: string; email: string; password: string; personalNumber: string };

    if (isLogin) {
      userInfo = { email, password };
      url = `${baseUrl}/users/login`;
    } else {
      userInfo = { name, email, password, personalNumber };
      url = `${baseUrl}/users`;
    }

    //use axios
    try {
      const response = await api.post(url, userInfo);

      authCtx.login(response.data.token, response.data.expirationDate, {
        id: response.data.user._id,
        name: response.data.user.name,
        email: response.data.user.email,
        personalNumber: response.data.user.personalNumber,
        isAdmin: response.data.user.isAdmin || false
      });
    } catch (error: any) {
      setError(error.message);
    }

    setIsLoading(false);
    if (!authCtx.isLoggedIn) {
      console.log("this is why");
    }
    navigate("/myRequests", { replace: true });
  };

  const resetPasswordHandler = () => {
    setIsResetPassword(true);
    setIsLogin(false);
  };

  const sendResetLinkHandler = async () => {
    try {
      //add validation
      await api.post(`${baseUrl}/users/resetPasswordLink/${emailRef.current?.value}`);
      navigate("/resetPassword");
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <div className={classes["auth-page"]}>
      <img src={coverPic} alt="cover" />
      <section className={classes.auth}>
      <h1>ברוכים הבאים למערכת הפניות של מדור בם</h1>
        <form onSubmit={submitHandler}>
          <h2>{isLogin ? "התחברות" : isResetPassword ? "שחזור ססמה" : "הרשמה"}</h2>
          {!isLogin && !isResetPassword && (
            <>
              <div className={classes.control}>
                <label htmlFor="name">
                  שם
                  <input type="name" id="name" required ref={nameRef} />
                </label>
              </div>
              <div className={classes.control}>
                <label htmlFor="personalNumber">
                  מספר אישי
                  <input type="number" id="personalNumber" required ref={personalNumberRef} />
                </label>
              </div>
            </>
          )}
          <div className={classes.control}>
            <label htmlFor="email">
              אימייל
              <input type="email" id="email" required ref={emailRef} />
            </label>
          </div>
          <div className={classes.control}>
            {!isResetPassword && (
              <label htmlFor="password">
                ססמה
                <input type="password" id="password" required ref={passwordRef} />
              </label>
            )}
            {isLogin && !isResetPassword && (
              <button className={classes.reset} type="button" onClick={resetPasswordHandler}>
                שכחתי ססמה
              </button>
            )}
          </div>
          <div className={classes.actions}>
            {isResetPassword ? (
              <button type="button" onClick={sendResetLinkHandler}>
                איפוס ססמה
              </button>
            ) : (
              !isLoading && <button>{isLogin ? "התחבר" : "צור חשבון"}</button>
            )}
            {isLoading && <LoadingSpinner/>}
            {!isResetPassword && (
              <button type="button" className={classes.toggle} onClick={switchAuthModeHandler}>
                {error && <p className={classes.error}>{error}</p>}
                {isLogin ? "צור חשבון" : "התחברות עם חשבון קיים"}
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};

export default AuthForm;

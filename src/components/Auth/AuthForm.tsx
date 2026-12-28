import React, { useRef, useState, useContext } from "react";
import useInput from "../../hooks/use-input";
import api from "../../api/api";
import AuthContext from "../../store/auth-context";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../UI/LoadingSpinner/LoadingSpinner";

import classes from "./AuthForm.module.css";
import coverPic from "../../media/img/cover.webp";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const AuthForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    value: name,
    hasError: nameHasError,
    isValid: isNameValid,
    valueChangeHandler: nameChangeHandler,
    valueBlurHandler: nameBlurHandler
  } = useInput((value: string) => value.trim() !== "");
  const {
    value: personalNumber,
    hasError: personalNumberHasError,
    isValid: isPersonalNumberValid,
    valueChangeHandler: personalNumberChangeHandler,
    valueBlurHandler: personalNumberBlurHandler
  } = useInput((value: string) => value.trim().length === 7);
  const {
    value: email,
    hasError: emailHasError,
    isValid: isEmailValid,
    valueChangeHandler: emailChangeHandler,
    valueBlurHandler: emailBlurHandler
  } = useInput((value: string) => value.includes("@"));
  const {
    value: password,
    hasError: passwordHasError,
    isValid: isPasswordValid,
    valueChangeHandler: passwordChangeHandler,
    valueBlurHandler: passwordBlurHandler
  } = useInput((value: string) => value.trim().length >= 7);

  const navigate = useNavigate();

  const authCtx = useContext(AuthContext);

  const isFormValid = isLogin
    ? isEmailValid && isPasswordValid
    : isResetPassword
      ? isEmailValid
      : isEmailValid && isNameValid && isPasswordValid && isPersonalNumberValid;

  const switchAuthModeHandler = () => {
    setIsLogin((prevState) => !prevState);
    setError(null);
    setIsLoading(false);
  };

  const submitHandler = async (event: React.SubmitEvent) => {
    event.preventDefault();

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

      console.log(response.data);
      authCtx.login(response.data.token, response.data.expirationDate, {
        id: response.data.user._id,
        name: response.data.user.name,
        email: response.data.user.email,
        personalNumber: response.data.user.personalNumber,
        isAdmin: response.data.user.isAdmin || false
      });
    } catch (error: any) {
      console.log(error.response.data);
      setIsLoading(false);
      if (error.response) {
        if (error.response.data.error.includes("duplicate key")) {
          return setError("שימו לב שכל אימייל ומא הינם יחודיים");
        }
        return setError("אחד או יותר מהנתונים שגוי.");

      }
      return setError(error.message);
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
      await api.post(`${baseUrl}/users/resetPasswordLink/${email}`);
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
                  <input
                    type="name"
                    id="name"
                    required
                    onChange={nameChangeHandler}
                    onBlur={nameBlurHandler}
                    value={name}
                    className={nameHasError ? classes.invalid : ""}
                  />
                  {nameHasError && <p className={classes.error}>שם לא יכול להיות ריק.</p>}
                </label>
              </div>
              <div className={classes.control}>
                <label htmlFor="personalNumber">
                  מספר אישי
                  <input
                    type="number"
                    id="personalNumber"
                    required
                    onChange={personalNumberChangeHandler}
                    onBlur={personalNumberBlurHandler}
                    value={personalNumber}
                    className={personalNumberHasError ? classes.invalid : ""}
                  />
                  {personalNumberHasError && <p className={classes.error}>מספר אישי הוא בן 7 ספרות</p>}
                </label>
              </div>
            </>
          )}
          <div className={classes.control}>
            <label htmlFor="email">
              אימייל
              <input
                type="email"
                id="email"
                required
                onChange={emailChangeHandler}
                onBlur={emailBlurHandler}
                value={email}
                className={emailHasError ? classes.invalid : ""}
              />
              {emailHasError && <p className={classes.error}>אימייל חייב להכיל @.</p>}
            </label>
          </div>
          <div className={classes.control}>
            {!isResetPassword && (
              <label htmlFor="password">
                ססמה
                <input
                  type="password"
                  id="password"
                  required
                  onChange={passwordChangeHandler}
                  onBlur={passwordBlurHandler}
                  value={password}
                  className={passwordHasError ? classes.invalid : ""}
                />
                {passwordHasError && <p className={classes.error}>ססמה חייבת להיות לפחות 7 תווים</p>}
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
              <button type="button" onClick={sendResetLinkHandler} disabled={!isFormValid}>
                איפוס ססמה
              </button>
            ) : (
              !isLoading && <button disabled={!isFormValid}>{isLogin ? "התחבר" : "צור חשבון"}</button>
            )}
            {isLoading && <LoadingSpinner />}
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

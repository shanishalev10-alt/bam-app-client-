import React, { useRef, useState, useContext } from "react";
import AuthContext from "../../store/auth-context";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/use-auth";

import classes from "./AuthForm.module.css";

const AuthForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { createUser, logIn } = useAuth();

  const navigate = useNavigate();

  const authCtx = useContext(AuthContext);

  const passwordRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const personalNumberRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const switchAuthModeHandler = () => {
    setIsLogin((prevState) => !prevState);
    setError(null);
  };

  const submitHandler = (event: React.SubmitEvent) => {
    event.preventDefault();
    const email = emailRef.current ? emailRef.current.value : "";
    const password = passwordRef.current ? passwordRef.current.value : "";
    const name = nameRef.current ? nameRef.current.value : "";
    const personalNumber = personalNumberRef.current ? personalNumberRef.current.value : "";

    //add validation

    setIsLoading(true);
    let url: string;
    let body:
      | { email: string; password: string }
      | { name: string; email: string; password: string; personalNumber: string };

    if (isLogin) {
      url = "http://localhost:3001/users/login";
      body = { email, password };
    } else {
      url = "http://localhost:3001/users";
      body = { name, email, password, personalNumber };
    }

    fetch(url, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          return res.json().then((data) => {
            let errorMessage = "פרטי ההתחברות שגויים";
            if (data && data.error && data.error.message) {
              errorMessage = data.error.message;
            }
            throw new Error(errorMessage);
          });
        }
      })
      .then((data) => {
        const expirationTime = new Date(data.expirationDate);
        authCtx.login(data.token, expirationTime.toISOString());
        navigate("/", { replace: true });
      })
      .catch((error) => {
        console.log(error);
        setError(error.message);
      });
    setIsLoading(false);
  };

  const resetPassword = () => {
    console.log("reseting password");
  };

  return (
    <section className={classes.auth}>
      <h1>{isLogin ? "התחברות" : "הרשמה"}</h1>
      <form onSubmit={submitHandler}>
        {!isLogin && (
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
          <label htmlFor="password">
            ססמה
            <input type="password" id="password" required ref={passwordRef} />
          </label>
          {isLogin && (
            <button className={classes.reset} type="button" onClick={resetPassword}>
              שכחתי ססמה
            </button>
          )}
        </div>
        <div className={classes.actions}>
          {!isLoading && <button>{isLogin ? "התחבר" : "צור חשבון"}</button>}
          {isLoading && <p>טוען...</p>}
          <button type="button" className={classes.toggle} onClick={switchAuthModeHandler}>
            {error && <p className={classes.error}>{error}</p>}
            {isLogin ? "צור חשבון" : "התחברות עם חשבון קיים"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default AuthForm;

import { useRef, useState } from "react";
import useInput from "../../hooks/use-input";
import classes from "./ChangePassword.module.css";
import api from "../../api/api";
import { useLocation, useNavigate } from "react-router-dom";
import LoadingSpinner from "../UI/LoadingSpinner/LoadingSpinner";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const ChangePassword = () => {
  const [error, setError] = useState<string | null>(null);
  const [passwordReseted, setPasswordReseted] = useState(false);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const resetToken = queryParams.get("resetToken") ?? "";
  const {
    value: password,
    hasError: passwordHasError,
    isValid: isPasswordValid,
    valueChangeHandler: passwordChangeHandler,
    valueBlurHandler: passwordBlurHandler
  } = useInput((value: string) => value.trim().length >= 7);
  const {
    value: secondPassword,
    hasError: secondPasswordHasError,
    isValid: isSecondPasswordValid,
    valueChangeHandler: secondPasswordChangeHandler,
    valueBlurHandler: secondPasswordBlurHandler
  } = useInput((value: string) => value.trim().length >= 7);
  const navigate = useNavigate();

  const submitHandler = async (event: React.SubmitEvent) => {
    event.preventDefault();

    try {
      const response = await api.patch(`${baseUrl}/users/changePassword/${resetToken}`, {
        newPassword: password
      });
      console.log(response);
      setPasswordReseted(true);
      setTimeout(() => {
        navigate("auth");
      }, 2000);
    } catch (error: any) {
      setError(error.message);
    }
  };

  const isFormValid = isPasswordValid && isSecondPasswordValid;

  return (
    <>
      {passwordReseted ? (
        <>
          <p>הססמה אופסה בהצלחה!</p> <LoadingSpinner />
        </>
      ) : (
        <section className={classes.auth}>
          <h1>עדכן ססמה כאן:</h1>
          <form onSubmit={submitHandler}>
            <div className={classes.control}>
              <label>
                ססמה
                <input
                  type="password"
                  id="password"
                  required
                  value={password}
                  onChange={(event) => {
                    passwordChangeHandler(event);
                    if (event.target.value === secondPassword) {
                      setError(null);
                    }
                  }}
                  onBlur={(event) => {
                    passwordBlurHandler();
                    if (event.target.value !== secondPassword) {
                      setError("הססמאות לא תואמות!");
                    }
                  }}
                  className={passwordHasError ? classes.invalid : ""}
                />
                {passwordHasError && <p className={classes.error}>ססמה חייבת להיות לפחות 7 תווים</p>}
              </label>
            </div>
            <div className={classes.control}>
              <label>
                אימות ססמה
                <input
                  type="password"
                  id="password-confirmation"
                  required
                  value={secondPassword}
                  onChange={(event) => {
                    secondPasswordChangeHandler(event);
                    if (password === event.target.value) {
                      setError(null);
                    }
                  }}
                  onBlur={(event) => {
                    secondPasswordBlurHandler();
                    if (password !== event.target.value) {
                      return setError("הססמאות לא תואמות!");
                    }
                  }}
                  className={secondPasswordHasError ? classes.invalid : ""}
                />
                {secondPasswordHasError && <p className={classes.error}>ססמה חייבת להיות לפחות 7 תווים</p>}
              </label>
            </div>
            {error && <p className={classes.error}>{error}</p>}
            <div className={classes.actions}>
              <button disabled={!isFormValid}>שנה ססמה</button>
            </div>
          </form>
        </section>
      )}
    </>
  );
};

export default ChangePassword;

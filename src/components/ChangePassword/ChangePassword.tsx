import { useEffect, useRef, useState } from "react";
import classes from "./ChangePassword.module.css";
import api from "../../api/api";
import { useLocation, useNavigate } from "react-router-dom";
import LoadingSpinner from "../UI/LoadingSpinner/LoadingSpinner";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const ChangePassword = () => {
  const [error, setError] = useState<string | null>(null);
  const [isValid, setIsValid] = useState(true); //change this to false and add validation
  const [passwordReseted, setPasswordReseted] = useState(false);
  const passwordRef = useRef<HTMLInputElement>(null);
  const passwordConfirmationRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const resetToken = queryParams.get("resetToken") ?? "";
  console.log(queryParams.get("resetToken"));

  const navigate = useNavigate();

  //   useEffect(() => {
  //     const password = passwordRef.current?.value;
  //     const passwordConfirmation = passwordConfirmationRef.current?.value;
  //     console.log(password === passwordConfirmation);

  //     if (password === passwordConfirmation) {
  //       setIsValid(true);
  //     } else {
  //       setIsValid(false);
  //     }
  //   }, [passwordRef.current?.value, passwordConfirmationRef.current?.value]);

  const submitHandler = async (event: React.SubmitEvent) => {
    event.preventDefault();

    try {
      const response = await api.patch(`${baseUrl}/users/changePassword/${resetToken}`, {
        newPassword: passwordRef.current?.value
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
                <input type="password" id="password" required ref={passwordRef} />
              </label>
            </div>
            <div className={classes.control}>
              <label>
                אימות ססמה
                <input type="password" id="password-confirmation" required ref={passwordConfirmationRef} />
              </label>
            </div>
            {error && <p className={classes.error}>{error}</p>}
            <div className={classes.actions}>
              <button className={!isValid ? classes.disabled : ""} disabled={!isValid}>
                שנה ססמה
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
};

export default ChangePassword;

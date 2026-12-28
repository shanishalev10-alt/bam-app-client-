import { useContext, useEffect, useState, useMemo } from "react";
import useInput from "../../hooks/use-input";
import AuthContext from "../../store/auth-context";
import classes from "./ProfileForm.module.css";
import api from "../../api/api";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const ProfileForm = () => {
  const [error, setError] = useState("");
  const {
    value: name,
    hasError: nameHasError,
    isValid: isNameValid,
    valueChangeHandler: nameChangeHandler,
    valueBlurHandler: nameBlurHandler,
    setEnteredValue: setName
  } = useInput((value: string) => value.trim() !== "");
  const {
    value: personalNumber,
    hasError: personalNumberHasError,
    isValid: isPersonalNumberValid,
    valueChangeHandler: personalNumberChangeHandler,
    valueBlurHandler: personalNumberBlurHandler,
    setEnteredValue: setPersonalNumber
  } = useInput((value: string) => `${value}`.trim().length === 7);
  const {
    value: email,
    hasError: emailHasError,
    isValid: isEmailValid,
    valueChangeHandler: emailChangeHandler,
    valueBlurHandler: emailBlurHandler,
    setEnteredValue: setEmail
  } = useInput((value: string) => value.includes("@"));

  const authCtx = useContext(AuthContext);

  const hasChanged = useMemo(() => {
    return (
      name !== authCtx.userInfo?.name ||
      email !== authCtx.userInfo?.email ||
      personalNumber !== authCtx.userInfo?.personalNumber
    );
  }, [authCtx.userInfo, name, email, personalNumber]);
  console.log(hasChanged, "hasChanged");

  useEffect(() => {
    setEmail(authCtx.userInfo?.email || "");
    setName(authCtx.userInfo?.name || "");
    setPersonalNumber(authCtx.userInfo?.personalNumber || "");
  }, [authCtx.userInfo]);

  const submitHandler = async (event: React.SubmitEvent) => {
    event.preventDefault();

    try {
      console.log(`${baseUrl}/users/${authCtx.userInfo?.id}`);
      const response = await api.patch(`${baseUrl}/users/${authCtx.userInfo?.id}`, {
        email,
        name,
        personalNumber
      });
      authCtx.resetUserInfo({
        id: response.data._id,
        name: response.data.name,
        email: response.data.email,
        personalNumber: response.data.personalNumber,
        isAdmin: response.data.isAdmin ?? false
      });
    } catch (error: any) {
      console.log(error);
      setError(error.message);
    }
  };

  const isFormValid = isEmailValid && isNameValid && isPersonalNumberValid;

  return (
    <form className={classes.form} onSubmit={submitHandler}>
      <div className={classes.control}>
        <label>
          שם
          <input
            name="name"
            type="name"
            value={name}
            onChange={nameChangeHandler}
            onBlur={nameBlurHandler}
            className={nameHasError ? classes.invalid : ""}
          />
          {nameHasError && <p className={classes.error}>שם לא יכול להיות ריק.</p>}
        </label>
      </div>
      <div className={classes.control}>
        <label>
          מספר אישי
          <input
            name="personal number"
            type="number"
            value={personalNumber}
            onChange={personalNumberChangeHandler}
            onBlur={personalNumberBlurHandler}
            className={personalNumberHasError ? classes.invalid : ""}
          />
          {personalNumberHasError && <p className={classes.error}>מספר אישי הוא בן 7 ספרות</p>}
        </label>
      </div>
      <div className={classes.control}>
        <label>
          אימייל
          <input
            name="email"
            type="email"
            value={email}
            onChange={emailChangeHandler}
            onBlur={emailBlurHandler}
            className={emailHasError ? classes.invalid : ""}
          />
          {emailHasError && <p className={classes.error}>אימייל חייב להכיל @.</p>}
        </label>
      </div>
      {error && <p className={classes.error}>{error}</p>}
      <div className={classes.action}>
        <button disabled={!isFormValid || !hasChanged}>שמור שינויים</button>
      </div>
    </form>
  );
};

export default ProfileForm;

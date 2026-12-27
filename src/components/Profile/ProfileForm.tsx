import { useContext, useEffect, useState, useMemo } from "react";

import AuthContext from "../../store/auth-context";
import classes from "./ProfileForm.module.css";
import api from "../../api/api";

const baseUrl = process.env["REACT_APP_SERVER_PATH"];

const ProfileForm = () => {
  // const [error, setError] = useState(null)
  const [name, setName] = useState("");
  const [personalNumber, setPersonalNumber] = useState("");
  const [email, setEmail] = useState("");

  const authCtx = useContext(AuthContext);

  const hasChanged = useMemo(() => {
    return (
      name !== authCtx.userInfo?.name ||
      email !== authCtx.userInfo?.email ||
      personalNumber !== authCtx.userInfo?.personalNumber
    );
  }, [authCtx.userInfo, name, email, personalNumber]);

  useEffect(() => {
    console.log(authCtx.userInfo?.name);
    setEmail(authCtx.userInfo?.email || "");
    setName(authCtx.userInfo?.name || "");
    setPersonalNumber(authCtx.userInfo?.personalNumber || "");
  }, [authCtx.userInfo]);

  const submitHandler = async (event: React.SubmitEvent) => {
    event.preventDefault();
    console.log("submit");
    //add validation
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
    }
  };

  return (
    <form className={classes.form} onSubmit={submitHandler}>
      <div className={classes.control}>
        <label>
          שם
          <input
            type="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
        </label>
      </div>
      <div className={classes.control}>
        <label>
          מספר אישי
          <input
            type="personalNumber"
            value={personalNumber}
            onChange={(event) => {
              setPersonalNumber(event.target.value);
            }}
          />
        </label>
      </div>
      <div className={classes.control}>
        <label>
          אימייל
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
        </label>
      </div>
      <div className={classes.action}>
        <button className={!hasChanged ? classes.disabled : ""} disabled={!hasChanged}>
          שמור שינויים
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;

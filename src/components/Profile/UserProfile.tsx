import { useContext } from "react";
import ProfileForm from "./ProfileForm";
import classes from "./UserProfile.module.css";
import AuthContext from "../../store/auth-context";
import { useNavigate } from "react-router-dom";
import Button from "../UI/Button/Button";
import BackPic from "../../media/img/back.png"

const UserProfile = () => {
  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <section className={classes.profile}>
      <Button onClick={goBack} className={classes.back}>
        <img src={BackPic} alt="back" /><p>אחורה</p>
      </Button>
      <h1>שלום {authCtx.userInfo?.name}</h1>
      <ProfileForm />
    </section>
  );
};

export default UserProfile;

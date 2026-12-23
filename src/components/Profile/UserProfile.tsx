import { useContext } from "react";
import ProfileForm from "./ProfileForm";
import classes from "./UserProfile.module.css";
import AuthContext from "../../store/auth-context";

const UserProfile = () => {
  const authCtx = useContext(AuthContext);
  

  return (
    <section className={classes.profile}>
      <h1>שלום {authCtx.userInfo?.name}</h1>
      <ProfileForm />
    </section>
  );
};

export default UserProfile;

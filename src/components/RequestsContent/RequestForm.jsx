import { useForm } from "react-hook-form";
import Button from "../UI/Button/Button";
import classes from "./RequestForm.module.css";
import { useContext, useRef } from "react";
import RequestContext from "../../store/request-context";
import exitIcon from "../../media/img/cross.png";

const RequestForm = (props) => {
  const requestCtx = useContext(RequestContext);
  const formRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { details: "", type: "" }
  });

  const onSubmit = (data) => {
    console.log(data);
    requestCtx.createRequest(data);
    formRef.current.reset();
    props.onCloseForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={classes.form} ref={formRef}>
      <img src={exitIcon} alt="exit" className={classes.exit} onClick={props.onCloseForm} />
      <label>
        סוג הבקשה
        <select {...register("type")} id="type" required>
          <option value="השחרה">השחרה</option>
          <option value="אישור כניסה">אישור כניסה</option>
          <option value="קידוד חוגר">קידוד חוגר</option>
          <option value="חתימת טופס שוס">חתימת טופס שוס</option>
        </select>
      </label>
      <label>
        פירוט
        <textarea
          id="details"
          type="details"
          
          aria-invalid={errors.details ? "true" : "false"}
          {...register("details")}
        />
      </label>
      {errors.details && <p role="alert">{errors.details.message}</p>}

      <Button type="submit">העלאת בקשה</Button>
    </form>
  );
};
export default RequestForm;

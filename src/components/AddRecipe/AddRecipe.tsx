import { useRef, useState, useContext } from "react";
import RecipesContext from "../../store/recipes-context";
import Button from "../UI/Button/Button";
import Card from "../UI/Card/Card";
import ErrorModul from "../UI/ErrorModul/ErrorModul";
import DynamicInputs from "../DynamicInputs/DynamicInputs";
import styles from "./AddRecipe.module.css";
import ConfirmModul from "../UI/ConfirmModul/ConfirmModul";

const PICTURE_TYPE = /image.*/;

const AddRecipe: React.FC<
  Partial<{
    id: string;
    title: string;
    instructions: string[];
    ingridiants: string[];
    src: string;
    onSwitchEditing: () => void;
  }>
> = (props) => {
  const { addRecipe, editRecipe } = useContext(RecipesContext);
  const [title, setTitle] = useState<string>(props.title || "");
  const [instructions, setInstructions] = useState<string[]>(
    props.instructions || [],
  );
  const [ingridiants, setIngridiants] = useState<string[]>(
    props.ingridiants || [],
  );
  const [src, setSrc] = useState<string | null>(props.src || "");
  const [error, setError] = useState<{ title: string; text: string } | null>(
    null,
  );
  const [isConfirming, setIsConfirming] = useState(false);

  const pictureInputRef = useRef<HTMLInputElement>(null);

  const validationTest = () => {
    //if any fields are empty
    if (title === "") {
      setError({
        title: "Missing Input",
        text: "Recipes should have a title",
      });

      return false;
    } else if (ingridiants.length === 0) {
      setError({
        title: "Missing Input",
        text: "At least one ingridiants is required",
      });

      return false;
    } else if (instructions.length === 0) {
      setError({
        title: "Missing Input",
        text: "At least one instruction is required",
      });

      return false;
    }

    return true;
  };

  const uploadPictureHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file && file.type.match(PICTURE_TYPE)) {
      return setSrc(URL.createObjectURL(file));
    }

    deletePicture();

    return setError({
      title: "Invalid File Type",
      text: "The input must be an image",
    });
  };

  const deletePicture = () => {
    setSrc("");

    const inputElement = pictureInputRef.current;

    if (inputElement) {
      inputElement.value = "";
    }
  };

  const titleChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const submitHandler = (event: React.SubmitEvent) => {
    event.preventDefault();

    if (!validationTest()) {
      return;
    }

    addRecipe({ title, ingridiants, instructions, src: src || "" });

    setTitle("");
    setInstructions([]);
    setIngridiants([]);
    setSrc("");
    event.target.reset();
  };

  const closePopupHandler = () => {
    setError(null);
  };

  const getUserConfirmation = () => {
    if (!validationTest()) {
      return;
    }

    setIsConfirming(true);
  };

  const saveChanges = () => {
    setIsConfirming(false);

    if (props.id) {
      editRecipe({
        id: props.id,
        title,
        ingridiants,
        instructions,
        src: src || "",
      });
      props.onSwitchEditing!();
    }
  };

  return (
    <div className={styles.outer}>
      {isConfirming && (
        <ConfirmModul
          onConfirm={saveChanges}
          onCancel={() => {
            setIsConfirming(false);
          }}
          text={"Are you sure? The changes will be permanent"}
          title={"Save changes?"}
        />
      )}
      {error && (
        <ErrorModul
          onClosePopup={closePopupHandler}
          title={error.title}
          text={error.text}
        />
      )}
      <Card className={styles.card}>
        <form className={styles.form} onSubmit={submitHandler}>
          {!props.title && <h2>'Add a recipe to your collection:)'</h2>}
          <label className={styles.label}>
            Recipe title
            <input
              type="text"
              value={title}
              onChange={titleChangeHandler}
              name="title"
              maxLength={50}
            />
          </label>
          <label className={styles["drop-zone"]}>
            <input
              type="file"
              accept="image/*"
              onChange={uploadPictureHandler}
              className={styles["file-input"]}
              ref={pictureInputRef}
            />
          </label>
          {src && (
            <>
              <img src={src} className={styles.preview} alt="preview" />
              <button
                className={styles["delete-button"]}
                onClick={deletePicture}
              >
                - Remove image
              </button>
            </>
          )}
          <div className={styles["main-content"]}>
            <label className={styles.label}>
              Recipe ingridiants
              <DynamicInputs
                inputValuesArray={ingridiants}
                setInputValuesArray={setIngridiants}
                fieldName="ingridiants"
              />
            </label>
            <label className={styles.label}>
              Recipe instructions
              <DynamicInputs
                inputValuesArray={instructions}
                setInputValuesArray={setInstructions}
                fieldName="instructions"
              />
            </label>
          </div>
          {props.onSwitchEditing ? (
            <div className={styles.actions}>
              <Button className={styles.cancel} onClick={props.onSwitchEditing}>
                Cancel
              </Button>
              <Button onClick={getUserConfirmation}>Save Changes</Button>
            </div>
          ) : (
            <Button type="submit">+ Add Recipe</Button>
          )}
        </form>
      </Card>
    </div>
  );
};

export default AddRecipe;

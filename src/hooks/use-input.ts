import { type ChangeEvent, useState, type FocusEventHandler } from "react";

const useInput = (validationFunc: (value: string) => boolean) => {
  const [enteredValue, setEnteredValue] = useState("");
  const [isTouched, setIsTouched] = useState(false);

  const valueIsValid = validationFunc(enteredValue);
  const hasError = !valueIsValid && isTouched;

  const valueChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setEnteredValue(event.target.value);
  };

  const valueBlurHandler = () => {
    setIsTouched(true);
  };

  const reset = () => {
    setEnteredValue("")
    setIsTouched(false)
  }

  return {
    value: enteredValue,
    hasError,
    isValid:valueIsValid,
    valueChangeHandler,
    valueBlurHandler,
    reset,
    setEnteredValue,
  };
};

export default useInput;

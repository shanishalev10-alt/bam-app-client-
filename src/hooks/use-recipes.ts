import { useReducer } from "react";
import RecipeModel, { RecipeContent } from "../models/recipe";

const defaultRecipesState: RecipeModel[] = [
  {
    id: "r1",
    title: "cake",
    ingridiants: ["flour", "eggs", "oil", "suger", "chocolate"],
    instructions: ["Mix in a bowl.", " 30 min in oven."],
  },
  {
    id: "r2",
    title: "cookies",
    ingridiants: ["flour", "eggs", "oil", "suger", "chocolate"],
    instructions: ["Mix in a bowl.", " 30 min in oven."],
  },
  {
    id: "r3",
    title: "brownies",
    ingridiants: ["flour", "eggs", "oil", "suger", "chocolate", "butter"],
    instructions: ["Mix in a bowl.", " 30 min in oven."],
  },
];

const initializeReducer: () => RecipeModel[] = () => {
  const recipes = localStorage.getItem("recipes");

  return recipes ? JSON.parse(recipes) : defaultRecipesState;
};

const recipesReducer = (
  state: RecipeModel[],
  action:
    | { type: "ADD"; payload: RecipeContent }
    | { type: "REMOVE"; payload: string }
    | { type: "EDIT"; payload: RecipeModel },
) => {
  let recipes;
  switch (action.type) {
    case "ADD":
      //add functionality
      const lastRecipe = state.at(-1);
      let newId: string;

      if (lastRecipe) {
        newId = `r${+lastRecipe.id.replace("r", "") + 1}`;
      } else {
        newId = "r1";
      }

      recipes = [
        ...state,
        {
          id: newId,
          ...action.payload,
        },
      ];

      localStorage.setItem("recipes", JSON.stringify(recipes));
      break;
    case "REMOVE":
      //remove functionality
      recipes = state.filter((recipe) => recipe.id !== action.payload);

      localStorage.setItem("recipes", JSON.stringify(recipes));
      break;

    case "EDIT":
      //edit functionality
      recipes = [...state];
      let newRecipeIndex = state.findIndex(
        (recipe) => recipe.id === action.payload.id,
      );

      recipes.splice(newRecipeIndex, 1, action.payload);

      localStorage.setItem("recipes", JSON.stringify(recipes));
      break;
    default:
      recipes = defaultRecipesState;
  }

  return recipes;
};

const useRecipes = () => {
  const [recipeState, dispatchRecipesAction] = useReducer(
    recipesReducer,
    defaultRecipesState,
    initializeReducer,
  );

  const addRecipe = (recipe: RecipeContent) => {
    dispatchRecipesAction({ type: "ADD", payload: recipe });
  };

  const removeRecipe = (identifier: string) => {
    dispatchRecipesAction({ type: "REMOVE", payload: identifier });
  };

  const editRecipe = (newRecipe: RecipeModel) => {
    dispatchRecipesAction({ type: "EDIT", payload: newRecipe });
  };

  return {
    recipes: recipeState,
    addRecipe,
    editRecipe,
    removeRecipe,
  };
};

export default useRecipes;

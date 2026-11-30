import React, { ReactNode } from "react";
import useRecipes from "../hooks/use-recipes";
import RecipeModel, { RecipeContent } from "../models/recipe";

const RecipesContext = React.createContext<{
  recipes: RecipeModel[];
  addRecipe: (recipe: RecipeContent) => void;
  editRecipe: (newRecipe: RecipeModel) => void;
  removeRecipe: (identifier: string) => void;
}>({
  recipes: [],
  addRecipe: (recipe) => {},
  editRecipe: (newRecipe) => {},
  removeRecipe: (identifier) => {},
});

export const RecipesContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const recipesObj = useRecipes();

  return (
    <RecipesContext.Provider value={recipesObj}>
      {children}
    </RecipesContext.Provider>
  );
};

export default RecipesContext;

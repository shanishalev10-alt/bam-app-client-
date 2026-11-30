type RecipeModel = {
  id: string;
  title: string;
  ingridiants: string[];
  instructions: string[];
  src?: string ;
};

export type RecipeContent = Omit<RecipeModel, 'id'>

export default RecipeModel;

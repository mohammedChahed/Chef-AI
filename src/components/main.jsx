import React from "react";
import ClaudeRecipe from "./claudeRecipe";
import IngredientsList from "./ingredientsList";
import { getRecipeFromMistral } from "../ai.js"
function Main() {
    
    const [ingredients , setIngredient] = React.useState([]);
    const lsitItems = ingredients.map( (ingredient , index) => <li key={index}> {ingredient} </li> );
    const [recipe, SetRecipe] = React.useState("")
    function addIngredient(formData) {
        // event.preventDefault();
        // const formEl = event.currentTarget ;
        // const formData = new FormData(formEl);
        const newIngredient = formData.get("ingredient");
        setIngredient(prevIngredient => [...prevIngredient, newIngredient]);
        // formEl.reset(); mli kadir function f action ga3 had stora li dyr lihom cmnt kydaro automatique
    }
    async function getRecipe(){
        const recipeMarkdown = await getRecipeFromMistral(ingredients);
        SetRecipe(recipeMarkdown);
    }
    return(
        <main>
            <form action={addIngredient}>
                <input  type="text" name="ingredient"
                 className="input" placeholder="e.g.oregano" />
                <button className="button">+ Add ingredient</button>
            </form>
            <IngredientsList ingredients={ingredients}
            getRecipe={getRecipe} lsitItems={lsitItems} />
            <ClaudeRecipe recipe = {recipe} /> 
        </main>
    );
}
export default Main ;
import React from 'react'
import type { Recipe } from '../types/recipe'
import { RecipeHeader } from './RecipeHeader'
import { RecipeImage } from './RecipeImage'
import { IngredientsList } from './IngredientsList'
import { StepsList } from './StepsList'

type Props = {
  recipe: Recipe
}

export class RecipePage extends React.Component<Props> {
  render() {
    const { recipe } = this.props

    return (
      <div className="page">
        <RecipeHeader
          title={recipe.title}
          description={recipe.description}
          time={recipe.time}
          servings={recipe.servings}
          difficulty={recipe.difficulty}
        />

        <RecipeImage imageUrl={recipe.imageUrl} alt={recipe.title} />

        <IngredientsList ingredients={recipe.ingredients} />

        <StepsList steps={recipe.steps} />
      </div>
    )
  }
}

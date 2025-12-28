import React from 'react'
import type { Ingredient } from '../types/recipe'

type Props = {
  ingredients: Ingredient[]
}

export class IngredientsList extends React.Component<Props> {
  render() {
    return (
      <section className="card">
        <h2 className="sectionTitle">🛒 Інгредієнти</h2>

        <ul className="ingredients">
          {this.props.ingredients.map((item, idx) => (
            <li key={idx} className="ingredientRow">
              <span className="ingredientName">{item.name}</span>
              <span className="ingredientAmount">{item.amount}</span>
            </li>
          ))}
        </ul>
      </section>
    )
  }
}

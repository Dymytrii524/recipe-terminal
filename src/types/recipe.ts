export type Ingredient = {
  name: string
  amount: string
}

export type Recipe = {
  title: string
  description: string
  time: string
  servings: number
  difficulty: string
  imageUrl: string
  ingredients: Ingredient[]
  steps: string[]
}

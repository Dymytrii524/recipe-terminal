import React from 'react'

type Props = {
  title: string
  description: string
  time: string
  servings: number
  difficulty: string
}

export class RecipeHeader extends React.Component<Props> {
  render() {
    const { title, description, time, servings, difficulty } = this.props

    return (
      <header className="header">
        <h1 className="title">{title}</h1>
        <p className="subtitle">{description}</p>

        <div className="badges">
          <span className="badge">⏱ Час: {time}</span>
          <span className="badge">🍽 Порцій: {servings}</span>
          <span className="badge">📊 Складність: {difficulty}</span>
        </div>
      </header>
    )
  }
}

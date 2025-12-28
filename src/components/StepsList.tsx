import React from 'react'

type Props = {
  steps: string[]
}

export class StepsList extends React.Component<Props> {
  render() {
    return (
      <section className="card">
        <h2 className="sectionTitle">👨‍🍳 Приготування</h2>

        <ol className="steps">
          {this.props.steps.map((step, idx) => (
            <li key={idx} className="stepItem">
              <span className="stepNumber">{idx + 1}</span>
              <p className="stepText">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    )
  }
}

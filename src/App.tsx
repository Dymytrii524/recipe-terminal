import React from 'react'
import './App.css'
import { recipe } from './data/recipe'
import { RecipePage } from './components/RecipePage'

export default class App extends React.Component {
  render() {
    return <RecipePage recipe={recipe} />
  }
}

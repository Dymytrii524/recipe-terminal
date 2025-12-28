import React from 'react'

type Props = {
  imageUrl: string
  alt: string
}

export class RecipeImage extends React.Component<Props> {
  render() {
    const { imageUrl, alt } = this.props
    return (
      <div className="imageWrap">
        <img className="image" src={imageUrl} alt={alt} />
      </div>
    )
  }
}

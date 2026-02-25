import React from 'react'

function Images({imgsrc, imgalt, className}) {
  return (
    <img className={`${className}`} src={imgsrc} alt={imgalt} />
  )
}

export default Images
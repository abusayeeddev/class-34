import React, { Children } from 'react'

function Container({children,className}) {
  return (
    <div className={` max-w-330 mx-auto items-center ${className}`}>{children}</div>

  )
}

export default Container
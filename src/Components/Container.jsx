
import React, { Children } from 'react'

const Container = ({children,classname}) => {
  return (
    <div className={`max-w-[1200px] m-auto ${classname}`}>{children}</div>
  )
}

export default Container



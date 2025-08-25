import React from 'react'

export const Heading = (props) => {
  return (
    <props.as className={props.className}>{props.text}</props.as>
  )
}

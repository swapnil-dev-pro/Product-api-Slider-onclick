import React from 'react'
import { FaArrowAltCircleLeft } from "react-icons/fa"

export const NextArrow = (props) => {
     const { className, style, onClick } = props;
  return (
    <div
      className={"text-4xl absolute left-[20px] top-[120px] z-10"} onClick={onClick} ><FaArrowAltCircleLeft /></div>
  )
}

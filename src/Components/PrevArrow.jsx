import React from "react";
import { FaCircleRight } from "react-icons/fa6";

export const PrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div  className={"text-4xl absolute right-[20px] top-[120px] z-20"} onClick={onClick}>
      <FaCircleRight />
    </div>
  );
};

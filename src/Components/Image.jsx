import React from "react";

const Image = ({ imgSrc, altSrc, className }) => {
  return <img className={`${className}`} src={imgSrc} alt={altSrc} />;
};

export default Image;

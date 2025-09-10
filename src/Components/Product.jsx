import React from "react";
import { Badge } from "./Badge";
import Image from "./Image";
import one from "/src/assets/Image (4).png";
import { Heading } from "./Heading";
import { FaHeartBroken } from "react-icons/fa";
import { FaCodeCompare } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { addtocart } from "../slices/addToCartSlice";
import { useDispatch } from "react-redux";

export const Product = ({ oneImg, pBadge, title, price }) => {
  let dispatch=useDispatch();



  let handelclick=()=>{
   dispatch(addtocart({
    title:title,
    img:oneImg,
    price:price,
    quantity:1,
   }));
    console.log({
    title:title,
    img:oneImg,
    price:price,
    quantity:1});
    
  }

  return (
    <div className=" relative mx-2">
      <Image imgSrc={oneImg} className={" bg-gray-100 w-full"} />
      <Badge badgetext={pBadge} className={"absolute top-5 left-5"} />
      <div className="flex justify-between mt-2">
        <Heading text={title} as={"h3"} />
        <Heading text={price} as={"h3"} />
      </div>
      <div
        className="bg-white h-[120px] w-[290px]  absolute bottom-8 left-0 
       opacity-0 hover:opacity-90 duration-700"
      >
        <h2 className="flex items-center justify-end gap-4 mt-4 mr-3">
          <span className="text-[#767676]">Add to Wish List</span>
          <FaHeartBroken />
        </h2>
        <h2 className="flex items-center justify-end gap-4 mt-4 mr-3">
          <span className="text-[#767676]">Compare</span>
          <FaCodeCompare />
        </h2>
           <div className="flex items-center justify-end gap-4 mt-4 mr-3" onClick={handelclick}>
            Add to Cart
            <FaShoppingCart />
         </div>
      </div>
    </div>
    // </div>
  );
};

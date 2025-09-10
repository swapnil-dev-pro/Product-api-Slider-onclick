import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { useSelector } from "react-redux";

export const Shopby = () => {
  let [showCart, setShowCart] = useState(false);
  let [show, setShow] = useState(false);
  let [seen, setSeen] = useState(false);
  let data = useSelector((state) => state.cart.value);
  return (
    <div className="mb-20 bg-gray-200 py-[50px] w-full flex justify-between relative">
      <div className="flex items-center gap-x-3" onClick={() => setShow(!show)}>
        <FaBars />
        <h4>Shop by Category</h4>
        {show && (
          <ul className="bg-white p-5 rounded-3xl absolute left-[200px] font-medium">
            <li>
              <a className="hover:font-bold" href="">
                Beauty
              </a>
            </li>
            <li>
              <a className="hover:font-bold" href="">
                Fragnece
              </a>
            </li>
            <li>
              <a className="hover:font-bold" href="">
                Grocerice
              </a>
            </li>
            <li>
              <a className="hover:font-bold" href="">
                Fourniture
              </a>
            </li>
          </ul>
        )}
      </div>
      <div className="flex relative">
        <input
          type="text"
          placeholder="Search Products"
          className="bg-white
            w-[500px] p-[10px]"
        />
        <FaSearch className="absolute right-[5%] top-[15px]" />
      </div>
      <div className="flex gap-x-5 items-center">
        <div
          className="flex items-center relative"
          onClick={() => setSeen(!seen)}
        >
          <FaUser />
          <FaCaretDown />
          {seen && (
            <ul
              className="bg-black text-white absolute top-10 right-0 z-10 h-[100px] w-[100px]
                     underline text-[15px] font-semibold text-center"
            >
              <li>
                <a href="http://">Sign up</a>
              </li>
              <li>
                <a href="http://">Log in</a>
              </li>
              <li>
                <a href="http://">Profile</a>
              </li>
              <li>
                <a href="http://">Other</a>
              </li>
            </ul>
          )}
        </div>
        <div className="text-2xl">
          <FaCartArrowDown onClick={() => setShowCart(!showCart)} />
        </div>
        {showCart && (
          <div className="w-[1000px] bg-teal-300 px-5 py-10 absolute top-25 right-0 z-10">
            <ImCross className="mb-2" onClick={() => setShowCart(!showCart)} />
            <ul className="flex justify-between border-2 p-3">
              <li className="w-[200px]">Title</li>
              <li>price</li>
              <li>quantity</li>
              <li>Image</li>
              <li>Total</li>
            </ul>
            {data.map((item) => (
              <ul className="flex justify-between border-2 p-3">
                <>
                  <li>{item.title}</li>
                  <li>{item.price}</li>
                  <li>{item.quantity}</li>
                  <li>
                    <img src={item.img} className="w-[40px]" />
                  </li>
                  <li>{parseFloat(item.price) * parseFloat(item.quantity)}</li>
                
                </>
              </ul>
            ))}
            <div className="mt-5 p-3 border-t-2 font-bold">
              Total:{" "}
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(
                data.reduce(
                  (total, item) =>
                    total + parseFloat(item.price) * parseFloat(item.quantity),
                  0
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

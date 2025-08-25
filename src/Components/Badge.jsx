import React from 'react'

export const Badge = ({badgetext,className}) => {
  return (
   <div className={`px-[20px] py-[10px] bg-black w-[100px] text-center text-white  ${className}`}>
      {badgetext} </div>
  )
}

import React from 'react'
import { AiFillHeart } from 'react-icons/ai'
import { FaComment } from "react-icons/fa";
import "./ReqUserPostCard.css"

const ReqUserPostCard = () => {
  return (
    <div className="p-2">
      <div className="post cursor-pointer w-64 h-64">

        <img
          className="cursor-pointer"
          src="https://plus.unsplash.com/premium_photo-1779380999128-b65d884cbc52?w=1000&auto=format&fit=crop&q=60"
          alt=""
        />

        <div className="overlay">
          <div className="flex gap-4 overlay-text">
            <div className="flex items-center gap-1">
              <AiFillHeart />
              <span>10</span>
            </div>

            <div className="flex items-center gap-1">
              <FaComment />
              <span>30</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ReqUserPostCard
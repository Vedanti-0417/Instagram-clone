import React, { useState } from 'react'
import CommentModal from "../Comment/CommentModel";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import {
  BsThreeDots,
  BsBookmark,
  BsBookmarkFill,
  BsEmojiSmile
} from 'react-icons/bs'
import { FaRegComment } from "react-icons/fa";
import { RiSendPlaneLine } from "react-icons/ri";
import "./PostCard.css"


const PostCard = () => {

  const [showDropDown, setShowDropDown] = useState(false);
  const [isPostLiked, setIsPostLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [openCommentModal, setOpenCommentModal] = useState(false);

  const handleSavePost = () => {
    setIsSaved(!isSaved);
  };

  const handlePostLike = () => {
    setIsPostLiked(!isPostLiked);
  };

  const handleDropDown = () => {
    setShowDropDown(!showDropDown);
  };

  return (
    <div className="w-full flex justify-center">

      <div className="border rounded-md bg-white w-full max-w-[470px]">

        {/* Header */}
        <div className="flex justify-between items-center w-full py-4 px-5">

          <div className="flex items-center">
            <img
              className="h-10 w-10 rounded-full object-cover"
              src="https://images.unsplash.com/photo-1780547300423-c6a539738adb?w=1000&auto=format&fit=crop&q=60"
              alt=""
            />

            <div className="pl-3">
              <p className="font-semibold text-sm">username</p>
              <p className="text-gray-500 text-xs">location</p>
            </div>
          </div>

          <div className="dropdown">
            <BsThreeDots
              className="dots cursor-pointer"
              onClick={handleDropDown}
            />

            <div className="dropdown-content">
              {showDropDown && (
                <p className="bg-black text-white py-2 px-4 rounded-md cursor-pointer">
                  Delete
                </p>
              )}
            </div>
          </div>

        </div>

        {/* Post Image */}
        <div className="w-full">
          <img
            className="w-full h-[550px] object-cover"
            src="https://plus.unsplash.com/premium_photo-1761839921926-70965dc6568b?w=500&auto=format&fit=crop&q=60"
            alt=""
          />
        </div>

        {/* Action Buttons */}
        <div className="p-4">

          <div className="flex justify-between">

            <div className="flex gap-4 items-center">

              {isPostLiked ? (
                <AiFillHeart
                  className="text-2xl text-red-500 cursor-pointer hover:opacity-70"
                  onClick={handlePostLike}
                />
              ) : (
                <AiOutlineHeart
                  className="text-2xl cursor-pointer hover:opacity-70"
                  onClick={handlePostLike}
                />
              )}

              <FaRegComment
  className="text-2xl cursor-pointer hover:opacity-70"
  onClick={() => setOpenCommentModal(true)}
/>
              <RiSendPlaneLine className="text-2xl cursor-pointer hover:opacity-70" />

            </div>

            <div className="cursor-pointer">
              {isSaved ? (
                <BsBookmarkFill
                  onClick={handleSavePost}
                  className="text-2xl"
                />
              ) : (
                <BsBookmark
                  onClick={handleSavePost}
                  className="text-2xl"
                />
              )}
            </div>

          </div>

        </div>

        {/* Likes & Comments */}
        <div className="w-full px-5 pb-3">

          <p className="font-semibold text-sm">
            10 Likes
          </p>

          <p className="text-sm mt-1">
            <span className="font-semibold">username</span> Beautiful day ✨
          </p>

          <p className="text-gray-500 py-2 cursor-pointer text-sm">
            View all 10 comments
          </p>

        </div>

        {/* Comment Input */}
        <div className="border-t w-full">

          <div className="flex w-full items-center px-5 py-3">

            <BsEmojiSmile className="text-xl cursor-pointer" />

            <input
              className="commentInput"
              type="text"
              placeholder="Add a comment..."
            />

            <button className="text-blue-500 font-semibold text-sm">
              Post
            </button>

          </div>

        </div>
         <CommentModal
  isOpen={openCommentModal}
  onClose={() => setOpenCommentModal(false)}
/>
      </div>

    </div>
  )
}

export default PostCard
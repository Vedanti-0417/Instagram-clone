import React, { useState } from 'react';
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const CommentCard = () => {

  const [isCommentLike, setIsCommentLike] = useState(false);

  const handleLikeComment = () => {
    setIsCommentLike(!isCommentLike);
  };

  return (
    <div className="flex justify-between items-start py-3">

      <div className="flex">

        <div>
          <img
            className="w-9 h-9 rounded-full object-cover"
            src="https://images.unsplash.com/photo-1773072525900-e29326544c12?w=1000&auto=format&fit=crop&q=60"
            alt=""
          />
        </div>

        <div className="ml-3">

          <p>
            <span className="font-semibold">
              username
            </span>

            <span className="ml-2">
              nice post 🔥
            </span>
          </p>

          <div className="flex items-center space-x-3 text-xs opacity-60 pt-2">
            <span>1 min ago</span>
            <span>23 Likes</span>
          </div>

        </div>

      </div>

      <div>
        {isCommentLike ? (
          <AiFillHeart
            onClick={handleLikeComment}
            className="text-sm cursor-pointer text-red-600"
          />
        ) : (
          <AiOutlineHeart
            onClick={handleLikeComment}
            className="text-sm cursor-pointer"
          />
        )}
      </div>

    </div>
  )
}

export default CommentCard;
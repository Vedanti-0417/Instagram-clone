import React from 'react';
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay
} from '@chakra-ui/react';

import {
  BsThreeDots,
  BsBookmark,
  BsEmojiSmile
} from "react-icons/bs";

import { AiOutlineHeart } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { RiSendPlaneLine } from "react-icons/ri";

import CommentCard from "./CommentCard";

const CommentModel = ({ onClose, isOpen }) => {
  return (
    <>
      <Modal
        size={"4xl"}
        onClose={onClose}
        isOpen={isOpen}
        isCentered
      >
        <ModalOverlay />

        <ModalContent>
          <ModalCloseButton />

          <ModalBody p={0}>

            <div className='flex h-[75vh]'>

              {/* Left Image */}
              <div className='w-[45%] flex flex-col justify-center bg-black'>
                <img
                  className='max-h-full w-full object-cover'
                  src="https://plus.unsplash.com/premium_photo-1733864775808-c7c1ccbe5422?q=80&w=764&auto=format&fit=crop"
                  alt=""
                />
              </div>

              {/* Right Side */}
              <div className='border-l w-[55%] flex flex-col h-full'>

                {/* Header */}
                <div className='flex justify-between items-center p-4 border-b'>

                  <div className='flex items-center'>
                    <img
                      className='w-9 h-9 rounded-full object-cover'
                      src="https://images.unsplash.com/photo-1780789593940-a82858c84d3b?w=1000&auto=format&fit=crop&q=60"
                      alt=""
                    />

                    <div className='ml-3'>
                      <p className='font-semibold'>username</p>
                    </div>
                  </div>

                  <BsThreeDots className='cursor-pointer text-lg' />

                </div>

                {/* Comments Scroll Area */}
                <div className='flex-1 overflow-y-auto p-4'>

                  {[1,2,3,4,5,6,7,8,9,10,11,12].map((item) => (
                    <CommentCard key={item} />
                  ))}

                </div>

                {/* Footer */}
                <div className='border-t'>

                  <div className='flex justify-between items-center px-4 py-3'>

                    <div className='flex gap-4'>

                      <AiOutlineHeart className='text-2xl cursor-pointer hover:opacity-70' />

                      <FaRegComment className='text-2xl cursor-pointer hover:opacity-70' />

                      <RiSendPlaneLine className='text-2xl cursor-pointer hover:opacity-70' />

                    </div>

                    <BsBookmark className='text-2xl cursor-pointer hover:opacity-70' />

                  </div>

                  <div className='px-4'>
                    <p className='font-semibold text-sm'>
                      1,245 likes
                    </p>

                    <p className='text-xs text-gray-500 mt-1'>
                      2 HOURS AGO
                    </p>
                  </div>

                  <div className='flex items-center border-t mt-3 px-4 py-3'>

                    <BsEmojiSmile className='text-xl cursor-pointer mr-3' />

                    <input
                      type='text'
                      placeholder='Add a comment...'
                      className='w-full outline-none'
                    />

                    <button className='text-blue-500 font-semibold'>
                      Post
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </ModalBody>
        </ModalContent>

      </Modal>
    </>
  )
}

export default CommentModel;
import React from 'react'
import {TbCircleDashed} from "react-icons/tb"

export const ProfileUserDetails = () => {
  return (
    <div className="py-10' w-full ">
      <div className="flex items-center">
            <div className="w-[15%]">
              <img 
  className="w-32 h-32 rounded-full"
  src="https://images.unsplash.com/photo-1780711229729-e9f371e8b602?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDR8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D" 
  alt=""
/>
 </div> 
 <div className="space-y-5">
    <div className="flex space-x-10 items-center">
        <p>Username</p>
        <button>Edit Profile</button>
        <TbCircleDashed></TbCircleDashed>
        </div>
        <div className="flex space-x-10">
            <div>
                <span className="font-semibold mr-2">10</span>
                <span>Posts</span>
            </div>
            <div>
                <span className="font-semibold mr-2">5</span>
                <span>follower</span>
            </div>
            <div>
                <span className="font-semibold mr-2">7</span>
                <span>following</span>
            </div>
        </div>
        <div>
            <p className="font-semibold">Full Name</p>
            <p className="font-thin text-sm">BTech CSE | building dreams in code 💻✨</p>
        </div>
 </div>
     

    </div>
    </div>
  );
};



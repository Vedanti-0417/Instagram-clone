import React from 'react';
import { useNavigate } from 'react-router-dom';

const StoryCircle = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/story");
  };

  return (
    <div onClick={handleNavigate} className='cursor-pointer flex flex-col items-center'>
      <img 
        className='w-16 h-16 rounded-full' 
        src="https://images.unsplash.com/photo-1780259106571-a868700d818b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzM3x8fGVufDB8fHx8fA%3D%3D" alt=""/>" 
        
      <p>username</p>
    </div>
  );
};

export default StoryCircle;








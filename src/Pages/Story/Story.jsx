import React from 'react';
import StoryViewer from "../../Components/StoryComponents/StoryViewer";

const Story = () => {
  const story = [
    {
      image: "https://images.unsplash.com/photo-1773072525900-e29326544c12?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2Mnx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      image: "https://images.unsplash.com/photo-1777711391050-7e0cefd4b33b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2OXx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      image: "https://images.unsplash.com/photo-1780789593940-a82858c84d3b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3NHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      image: "https://images.unsplash.com/photo-1781140435543-4e13447d9a0e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4MXx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        image:"https://images.unsplash.com/photo-1781004003718-bd640c57104a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMTJ8fHxlbnwwfHx8fHw%3D"
    }
  ];

  return (
    <div>
      <StoryViewer stories={story} />
    </div>
  );
};

export default Story;
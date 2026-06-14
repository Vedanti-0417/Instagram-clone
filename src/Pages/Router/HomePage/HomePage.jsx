import React from 'react'
import StoryCircle from "../../../Components/Story/StoryCircle";
import HomeRight from "../../../Components/Homeright/HomeRight";
import PostCard from "../../../Components/Post/PostCard"
import CreatePostModal from '../../../Components/Post/CreatePostModel';


const HomePage = () => {
  return (
    <div>
      <div className="mt-10 flex w-full justify-center">

  <div className="w-[44%] px-10">
    <div className="storyDiv flex space-x-2 border p-4 rounded-md justify-start w-full">
      {[1,1,11].map((item,index)=>(
        <StoryCircle key={index}/>
      ))}
    </div>

    <div className="space-y-10 mt-10 flex flex-col items-center">
  {[1,1].map((item,index)=><PostCard key={index}/>)}
</div>
  </div>

  <div className="w-[35%]">
    <HomeRight />
  </div>

</div>

<CreatePostModal/>
    </div>
  )
}

export default HomePage

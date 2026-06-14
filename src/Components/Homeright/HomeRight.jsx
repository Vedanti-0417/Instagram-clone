import React from 'react'
import SuggestionCard from "./SuggestionCard";

const HomeRight = () => {
  return (
    <div>

      <div>

        {/* Profile Section */}
        <div className="flex justify-between items-center">

          <div className='flex items-center'>

            <div>
              <img
                className='w-12 h-12 rounded-full object-cover'
                src="https://images.unsplash.com/photo-1779684474703-5c0519bcf7e8?w=500&auto=format&fit=crop&q=60"
                alt=""
              />
            </div>

            <div className='ml-3'>
              <p className='font-semibold'>FullName</p>
              <p className='opacity-70 text-sm'>username</p>
            </div>

          </div>

          <div>
            <p className="text-blue-700 font-semibold cursor-pointer">
              Switch
            </p>
          </div>

        </div>

        {/* Suggestions */}
        <div className='space-y-5 mt-10'>

          {[1, 1, 11, 1, 1, 11].map((item, index) => (
            <SuggestionCard key={index} />
          ))}

        </div>

      </div>

    </div>
  )
}

export default HomeRight
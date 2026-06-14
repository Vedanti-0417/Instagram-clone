import React from 'react'

const SuggestionCard = () => {
  return (
    <div className='flex justify-between items-center'>

      <div className='flex items-center'>

        <img
          className='w-9 h-9 rounded-full object-cover'
          src="https://images.unsplash.com/photo-1780737213141-707e3dbc6c6a?w=500&auto=format&fit=crop&q=60"
          alt=""
        />

        <div className='ml-3'>

          <p className='text-sm font-semibold'>
            username
          </p>

          <p className='text-xs text-gray-500'>
            Suggested for you
          </p>

        </div>

      </div>

      <p className="text-blue-500 text-sm font-semibold cursor-pointer hover:text-blue-700">
        Follow
      </p>

    </div>
  )
}

export default SuggestionCard
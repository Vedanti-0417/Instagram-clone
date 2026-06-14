import React from 'react'

const SearchUserCard = () => {
  return (
    <div className='py-2 cursor-pointer'>
      <div className='flex items-center'>
        <img className='w-10 h-10 rounded-full' src="https://images.unsplash.com/photo-1780995173654-fd42bcb501cd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyN3x8fGVufDB8fHx8fA%3D%3D"alt=""/>
        <div className='ml-3'>
            <p>full name</p>
            <p className='opacity-70'>username</p>
        </div>
      </div>
    </div>
  )
}

export default SearchUserCard

import React from 'react'
import Sidebar from '../../Components/Sidebar/Sidebar'
import { Routes, Route } from 'react-router-dom'
import HomePage from './HomePage/HomePage'
import Profile from "../Profile"
import Story from "../Story/Story";

const Router = () => {
  return (
    <div>
      <div className="flex">
        <div>
          <Sidebar />
        </div>

        <div className="w-full">
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/username' element={<Profile/>} />
            <Route path="/story" element={<Story/>}></Route>
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default Router
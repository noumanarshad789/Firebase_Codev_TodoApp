import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'

const Frontend = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='about' element={<></>} />
        <Route path='contact' element={<></>} />
    </Routes>
  )
}

export default Frontend
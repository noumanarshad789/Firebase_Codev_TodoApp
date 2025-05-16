import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'

const Dashboard = () => {
  return (
    <Routes>
        <Route index element={<Home/>} />
        <Route path='*' element={<>404 page not found.</>} />
    </Routes>
  )
}

export default Dashboard
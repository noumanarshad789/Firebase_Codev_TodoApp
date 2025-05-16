import { Navigate } from 'react-router-dom'
import { useAuthContext } from '../contexts/AuthContext'
import React from 'react'

const PrivateRoute = ({ Component }) => {

  const { isAuth } = useAuthContext();
  console.log('isAuth', isAuth)
  if (!isAuth) return <Navigate to="/auth/login" />
  return (
    <Component />
  )
}

export default PrivateRoute
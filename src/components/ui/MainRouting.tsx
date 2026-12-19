import React from 'react'
import { Navigate } from 'react-router-dom';

export default function MainRouting({children}:{children:React.ReactNode}) {
    const isToken = localStorage.getItem('userToken');
   if (isToken) 
    return <Navigate to={'/feed'}></Navigate>
   
else
    return children
}

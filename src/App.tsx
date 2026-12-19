
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Home from './featured/Home/Home';
import Layout from './components/layout/Layout';
import Profile from './featured/Profile/Profile';
import { ToastContainer} from 'react-toastify'
import Feed from './featured/feed/Feed';
// import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import Notification from './featured/notification/Notification';
import ProtectedRoute from './components/ui/ProtectedRoute';
import MainRouting from './components/ui/MainRouting';
import PostDetails from './featured/PostaDetails/PostDetails';
import ChangePassword from './featured/auth/changePassword/ChangePassword';


// const queryClient = new QueryClient()

function App() {
const routes= createBrowserRouter([
  {path:'/',element:<MainRouting><Home></Home></MainRouting>},
  {element:<Layout></Layout>,children:[
    {path:'/profile',element:<ProtectedRoute><Profile></Profile></ProtectedRoute>},
    {path:'/feed',element:<ProtectedRoute><Feed></Feed></ProtectedRoute>},
    {path:'/notification',element:<ProtectedRoute><Notification></Notification></ProtectedRoute>},
   {path:'/posts/:postId',element:<ProtectedRoute><PostDetails></PostDetails></ProtectedRoute>},
       {path:'/change-password',element:<ProtectedRoute><ChangePassword></ChangePassword></ProtectedRoute>},


  ]}
])

  return (
    <>
    {/* <QueryClientProvider key={queryClient}> */}
      <RouterProvider router={routes}></RouterProvider>
<ToastContainer autoClose={1000} />
    {/* </QueryClientProvider> */}

    </>
  )
}

export default App

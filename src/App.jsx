import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Posts from './Pages/Posts'
import SinglePost from './Pages/SinglePost'
import Home from './Pages/Home'
import RegisterForm from './Componets/RegisterForm'

const router =  createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
          index: true,
        element:<Home/>
      },
      {
        path:"/posts",
        element:<Posts/>
      },
      {
        path:"/posts/:id",
        element:<SinglePost/>
      },
      {
        path:"/register",
        element:<RegisterForm/>
      }
    ]
  }
])

 const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App

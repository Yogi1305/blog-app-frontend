import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom'

import Home from './component/Home.jsx'
import Login from './component/Login.jsx'
import Register from './component/Register.jsx'
import MyBlog from './component/MyBlog.jsx'
import Createblog from './component/Createblog.jsx'
import Blog from './component/Blog.jsx'

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },
  {
    path: "/myblog",
    element: <MyBlog/>
  },{
    path:"/createblog",
    element:<Createblog/>
  },{
    path:"/myblog/:id",
    element:<Blog/>
  }
])

function App() {
 

  return (
    <>
      <RouterProvider router={router} >
      <h1 className="text-3xl font-bold underline">Hello World</h1>
      <Home/>
      </RouterProvider>
     
    </>
  )
}

export default App

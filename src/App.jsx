import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Components/Home'
import Products from './Components/Products'
import Nav from './Components/Nav'
import Product from './Components/Product'

const App = () => {

  let router = createBrowserRouter([
    {
      path: '/',
      element: <><Nav/><Home /></>
    },
    {
      path: '/products',
      element: <><Nav/><Products /></>
    },
    {
      path: '/product/:id',
      element: <><Nav/><Product /></>
    }
  ])

  return (
    <div className='bg-gray-700'>
      <RouterProvider router={router} />
    </div>
  )
}

export default App

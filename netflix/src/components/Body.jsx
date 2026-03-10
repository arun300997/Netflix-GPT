import React from 'react'
import Header from './Header'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './login'
import Browser from './Browser'

const Body = () => {

    const appRouter = createBrowserRouter([

        {
            path: "/login",
            element: <Login/>
        },
        {
            path: "/browse",
            element: <Browser/>
        }
    ])

  return (
    <div>
     <RouterProvider router={appRouter}/>
    </div>
  )
}

export default Body
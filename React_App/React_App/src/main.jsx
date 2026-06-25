import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/Course'
import Course from './components/Course'
import {createBowserRouter, RouterProvider} from 'react-router-dom'
const router = createBowserRouter([

  {
    path:"/",
    element: <h1>home page</h1>
  },

  {
    path:"/about",
    element: <h1>About Page</h1>
  }
]);


//Render the router
const root =ReactDOM.createRoot(document.getElementById("root"));
root.render(  

  <React.StrictMode>
  <RouterProvider router={router} />
  </React.StrictMode>
);

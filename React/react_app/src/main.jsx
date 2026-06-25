import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import "./index.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from "./components/Home";
import Course from "./components/Course";
import NotFound from "./components/NotFound";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home title="Welcome to Dodge Cars" description="Explore our premium collection of Dodge vehicles!" />,
    errorElement: <NotFound />
  },
  {
    path: "/cars",
    element: <Course />,
    errorElement: <NotFound />
  },
  {
    path: "/sedan",
    element: <Course />,
    errorElement: <NotFound />
  },
  {
    path: "/suv",
    element: <Course />,
    errorElement: <NotFound />
  },
  {
    path: "/sports",
    element: <Course />,
    errorElement: <NotFound />
  },
  {
    path: "/offers",
    element: <Course />,
    errorElement: <NotFound />
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <NotFound />
  },
  {
    path: "/signup",
    element: <Signup />,
    errorElement: <NotFound />
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
    errorElement: <NotFound />
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

import { createBrowserRouter } from "react-router";
import HomeLayOut from "../Layouts/HomeLayOut";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";
import AuthLayOut from "../Layouts/AuthLayOut";
import LOgIn from "../Pages/LOgIn";
import Register from "../Pages/Register";
import NewsDetails from "../Pages/NewsDetails";
import PrivateRouter from "../Provider/PrivateRouter";
import Loading from "../Pages/Loading";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayOut></HomeLayOut>,
    children: [
      {
        index:true,
        element: <Home></Home>
      },
      {
        path:'/category/:id',
        element: <CategoryNews></CategoryNews>,
        loader: ()=>fetch('/news.json'),
        hydrateFallbackElement: <Loading></Loading>
      
      },

    ]
  },
  {
    path: "/auth",
    element: <AuthLayOut></AuthLayOut>,
    children: [
       {
        path:"/auth/login",
        element:<LOgIn></LOgIn>
       },
       {
        path:"/auth/register",
        element:<Register></Register>
       },

    ]

  },
  {
    path: "/newsdetails/:id",
    element: <PrivateRouter><NewsDetails></NewsDetails></PrivateRouter>,
    loader: ()=>fetch('/news.json'),
    hydrateFallbackElement: <Loading></Loading>
  },
  {
    path: "/*",
    element: <div>Error 404</div>,
  },
]);

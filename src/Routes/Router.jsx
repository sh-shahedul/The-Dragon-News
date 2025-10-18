
import { createBrowserRouter } from "react-router";
import HomeLayOut from "../Layouts/HomeLayOut";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";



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
        loader: ()=>fetch('/news.json')
      
      },

    ]
  },
  {
    path: "/auth",
    element: <div>Auth layout</div>,
  },
  {
    path: "/news",
    element: <div>news layout</div>,
  },
  {
    path: "/*",
    element: <div>Error 404</div>,
  },
]);

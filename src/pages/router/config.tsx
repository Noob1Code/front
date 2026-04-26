import type { RouteObject } from "react-router-dom";
import NotFound from "../NotFound";
import Home from "../home/page";
import Product from "../product/page";
import Cart from "../cart/page";
import Auth from "../auth/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/product/:id",
    element: <Product />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/login",
    element: <Auth />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
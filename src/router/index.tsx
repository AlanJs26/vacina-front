import { createBrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import RootLayout from "@/layouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "admin",
        element: <Admin />,
      },
    ],
  },
]);

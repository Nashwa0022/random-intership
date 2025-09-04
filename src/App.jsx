import Home from "./Components/Home/Home";
import Products from "./Components/Products/Products";
import ProductsDetails from "./Components/ProductsDetails/ProductsDetails";
import Layout from "./Components/Layout/Layout";
import Services from "./Components/Services/Services";
import WallDecrations from "./Components/WllaDecorations/WllaDecorations";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AdminDashboard from "./Components/adminDashboard/AdminDashboard";
import AdminRoute from "./routes/AdminRoute";
import AdminLayout from "./Components/Layout/adminLayout/AdminLayout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Feedback from "./feedback/Feedback";
import Table from "./Components/table/Table";
import Wall from "./Components/wall/Wall";
import Mazlat from "./Components/mazlat/mazlat";
import ThreeDModel from "./Components/threeD/threeDModel";
import Model3DPage from "./Components/threeD/3DModelPage.jsx";
import { Toaster } from "react-hot-toast";
import Wishlist from "./Components/Wishlist/Wishlist.jsx";
import Card from "./Components/Card/Card.jsx";
import GridList from "./Components/gridList/GridList.jsx";
const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "product", element: <Products /> },
      { path: "ProductDetails/:id", element: <ProductsDetails /> },
      { path: "services", element: <Services /> },
      { path: "wllaDecorations", element: <WallDecrations /> },
      { path: "feedback", element: <Feedback /> },
      { path: "Table", element: <Table /> },
      { path: "Wall", element: <Wall /> },
      { path: "Mazlat", element: <Mazlat /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "card", element: <Card /> },
      { path: "/category/:slug", element: <GridList /> },
      { path: "category/3dmodel", element: <ThreeDModel /> },
      { path: "/3dmodel/:id", element: <Model3DPage /> },
    ],
  },
  {
    path: "admin-dashboard",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: (
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        ),
      },
    ],
  },
  {
    path: "signin",
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: "signup",
    children: [
      {
        index: true,
        element: <SignUp />,
      },
    ],
  },
]);
export default function App() {
  return (
   <>
      <Toaster
        position="top-left"
        toastOptions={{
          style: {
            direction: "rtl",
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            fontSize: "18px",
            fontFamily: "Tajawal, sans-serif",
          },
        }}
      />
      <RouterProvider router={router} />
    </>
  );
}

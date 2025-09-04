import React from "react";
import Navbar from "../Navbar/Navbar";
import Navbar2 from "../Navbar2/Navbar2";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <>
      <Navbar />
      <Navbar2/>
      <div className="container">
        <Outlet />
      </div>
      <Footer/>
    </>
  );
}

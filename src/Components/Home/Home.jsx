import React from "react";
import Products from "../Products/Products";
import Navbar from "../Navbar/Navbar";
import CategorySlider from "../CategorySlider/CategorySlider";
import MainSlider from "../MainSlider/MainSlider";
import style from "./style.module.css";
import { Link } from "react-router-dom";
import ScrollToTop from "../ScrollUP/ScrollToTop";

export default function Home() {
  localStorage.setItem("role", 'admin');

  return (
    <>
      <MainSlider />
      <CategorySlider />
      <Products />
      <Link
        href="https://wa.me/رقم_الهاتف"
        target="_blank"
        rel="noopener noreferrer"
        className={`${style.whatsapp_button}`}
      >
        <i class="fa-brands fa-square-whatsapp"></i>
      </Link>
      <ScrollToTop />
    </>
  );
}

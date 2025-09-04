import React, { useState } from "react";
import "./NavbarFeedback.css";

const NavbarFeedback = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };



  return (
    <nav className="navbar-feedback">
      <div className="navbar-right">
        <span className="logo">آراء العملاء</span>
      </div>

      <div className="navbar-left">
        {/* زر القائمة (موبايل فقط) */}
        <div className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* قائمة الموبايل الجانبية */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <input
            type="text"
            placeholder="ابحث عن شيء..."
            className="search-box-mobile"
          />

          <ul className="nav-links-mobile">
            <li><a href="/">الرئيسية</a></li>
            <li><a href="#">المنتجات</a></li>
            <li><a href="#">التقارير</a></li>
            <li><a href="#">الدعم</a></li>
          </ul>
        </div>

        {/* روابط التنقل (ديسكتوب فقط) */}
        <ul className="nav-links desktop">
          <li><a href="/">الرئيسية</a></li>
          <li><a href="#">المنتجات</a></li>
          <li><a href="#">التقارير</a></li>
          <li><a href="#">الدعم</a></li>
        </ul>

        {/* مربع البحث (يظهر فقط في الديسكتوب) */}
        <input
          type="text"
          placeholder="ابحث عن شيء..."
          className="search-box desktop"
        />

      </div>
    </nav>
  );
};

export default NavbarFeedback;














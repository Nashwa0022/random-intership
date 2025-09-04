import React, { useState } from "react";
import styles from "./styles.module.css";
import logo from "../../../assets/MainLogo.png";
import SearchBox from "../../SearchBox/SearchBox";
import { Link } from "react-router-dom";

const NavbarAdmin = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { 
    navbar, 
    navLinks, 
    navBrand, 
    mobileMenu, 
    hamburger, 
    mobileOverlay,
    searchBoxContainer,
    mobileMenuOpen ,
    mobileMenuHeader ,
    mobileSearch,
    mobileNavLinks,
    CloseBtn
    
  } = styles;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`${navbar}`}>
        {/* Brand Section */}
        <div className={`${navBrand}`}>
          <img src={logo} alt="logo" width={48} height={74} />
          <p>لوحة تحكم المديرين</p>
        </div>

        {/* Desktop Navigation */}
        <div className={`${navLinks}`}>
          <ul>
            <li>
              <Link to="/">الرئيسية</Link>
            </li>
            <li>
              <Link to="/products">المنتجات</Link>
            </li>
            <li>
              <Link to="/reports">التقارير</Link>
            </li>
            <li>
              <Link to="/support">الدعم</Link>
            </li>
          </ul>
          <div className={`${searchBoxContainer}`}>
            <SearchBox />
          </div>
        </div>

        {/* Mobile icon Menu */}
        <button 
          className={`${hamburger} ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Menu Overlay */}
      {isMenuOpen && (
        <div className={`${mobileOverlay}`} onClick={closeMenu}></div>
      )}

      {/*Menu */}
      <div className={`${mobileMenu} ${isMenuOpen ? mobileMenuOpen  : ''}`}>
        <div className={`${mobileMenuHeader}`}>
          <h3>القائمة</h3>
          <button onClick={closeMenu} className={`${CloseBtn}`}>×</button>
        </div>
        
        <div className={`${mobileSearch}`}>
          <SearchBox />
        </div>
        
        <ul className={`${mobileNavLinks}`}>
          <li>
            <Link to="/" onClick={closeMenu}>الرئيسية</Link>
          </li>
          <li>
            <Link to="/products" onClick={closeMenu}>المنتجات</Link>
          </li>
          <li>
            <Link to="/reports" onClick={closeMenu}>التقارير</Link>
          </li>
          <li>
            <Link to="/support" onClick={closeMenu}>الدعم</Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default NavbarAdmin;
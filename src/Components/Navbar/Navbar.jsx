import { Link, useNavigate } from "react-router-dom";
import style from "./style.module.css";
import { useState } from "react";
import SearchToggle from "../searchbarToggle/SearchToggle";
import { FaRegHeart } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const { navbar, brand, toggler, navLink, authBtn } = style;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const navigate = useNavigate();
  return (
    <nav className={`navbar navbar-expand-lg py-3 ${navbar}`} dir="rtl">
      <div className="container">
        <Link className={`navbar-brand ${brand}`} to="/">
          مؤسسة هاني الشرقاوي
        </Link>

        <button
          className={`navbar-toggler ${toggler}`}
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? (
            <span className="fs-1 border-0">&times;</span>
          ) : (
            <span className="navbar-toggler-icon"></span>
          )}
        </button>

        <div
          className={`navbar-collapse ${
            isMenuOpen ? "show d-block" : "collapse"
          }`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link ${navLink}`}
                to="/"
                onClick={() => setIsMenuOpen(false)}
              >
                الصفحة الرئيسية
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${navLink}`}
                to="/product"
                onClick={() => setIsMenuOpen(false)}
              >
                جميع المنتجات
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${navLink}`}
                to="/bedrooms"
                onClick={() => setIsMenuOpen(false)}
              >
                غرف النوم
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${navLink}`}
                to="/category/livingroom"
                onClick={() => setIsMenuOpen(false)}
              >
                غرف المعيشة
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${navLink}`}
                to="/category/kids"
                onClick={() => setIsMenuOpen(false)}
              >
                أثاث الأطفال
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${navLink}`}
                to="/services"
                onClick={() => setIsMenuOpen(false)}
              >
                الخدمات
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3 ms-auto mt-3 mt-lg-0">
            <span
              className="bg-light rounded-2 d-flex justify-content-center align-items-center"
              style={{ width: "40px", height: "40px" }}
            >
              <FaRegHeart
              onClick={()=>navigate("/wishlist")}
                style={{ width: "20px", height: "20px", cursor: "pointer" }}
              />
            </span>
            <span
              className="bg-light rounded-2 d-flex justify-content-center align-items-center"
              style={{ width: "40px", height: "40px" }}
            >
              <FiShoppingCart
              onClick={()=>navigate("/card")}
                style={{ width: "20px", height: "20px", cursor: "pointer" }}
              />


            </span>
            <SearchToggle showInput={showInput} setShowInput={setShowInput} />
            {!showInput && (
              <>
                <Link
                  to="/signin"
                  className={`btn btn-outline-primary ${authBtn}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  تسجيل الدخول
                </Link>
                <Link
                  to="/signup"
                  className={`btn btn-primary ${authBtn}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  إنشاء حساب
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

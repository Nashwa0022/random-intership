import React from "react";
import { Link } from "react-router-dom";
import style from "./style.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Contactus from "../Contactus/Contactus";

const Footer = () => {
  return (
    <>
      <Contactus />
      <footer className={`bg-dark text-light py-5 ${style.dir}`}>
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <ul className="list-unstyled text-muted ps-3">
                <h4 className="fw-bold mb-3 text-light mb-3 ">الشركة</h4>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a
                    href="#"
                    className="text-decoration-none text-light ;
"
                  >
                    من نحن
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    لماذا نحن؟
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    الأسعار
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    آراء العملاء
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-md-3">
              <ul className="list-unstyled text-muted ps-3">
                <h4 className="fw-bold mb-3 text-light mb-3">الموارد</h4>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    سياسة الخصوصية
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    الشروط والأحكام
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    المدونة
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    اتصل بنا
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-md-3">
              <ul className="list-unstyled text-muted ps-3">
                <h4 className="fw-bold mb-3 text-light">المنتجات</h4>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    إدارة المشاريع
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    متابعة الوقت
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    جدولة الوقت
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    توليد العملاء المحتملين
                  </a>
                </li>
                <li className={`mb-2 ${style.footer_link}`}>
                  <a href="#" className="text-decoration-none text-light">
                    التعاون عن بعد
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-md-3">
              <h4 className="fw-bold">عنوان الموقع</h4>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <div className="border-top border-white w-25"></div>
            <p className="text-light mb-0">وسائل التواصل</p>
            <div className="border-top border-white w-25"></div>
          </div>

          <div className="text-center mt-3">
            <div className="d-flex justify-content-center gap-3 mt-3">
              <Link to="#" className={`text-light fs-5 ${style.social_icon}`}>
                <i className="fab fa-facebook-f"></i>
              </Link>
              <Link to="#" className={`text-light fs-5 ${style.social_icon}`}>
                <i className="fab fa-twitter"></i>
              </Link>
              <Link to="#" className={`text-light fs-5 ${style.social_icon}`}>
                <i className="fab fa-instagram"></i>
              </Link>
              <Link to="#" className={`text-light fs-5 ${style.social_icon}`}>
                <i className="fab fa-linkedin-in"></i>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

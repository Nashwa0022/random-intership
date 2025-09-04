import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import style from "./style.module.css";

export default function CategorySlider() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5005/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);


// مكون السهم التالي (يمين)
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className={style.customArrow + " " + style.nextArrow} onClick={onClick}>
      <FaChevronRight />
    </div>
  );
};

// مكون السهم السابق (يسار)
const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className={style.customArrow + " " + style.prevArrow} onClick={onClick}>
      <FaChevronLeft />
    </div>
  );
};

const settings = {
    dots: false, // تم تغيير القيمة هنا لإزالة النقاط
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };


  return (
    <div className="container mt-5 mb-5" style={{ backgroundColor: "#f9f9f9" }}>
      <h3 className={style.categoryTitle}>تصفح الفئات</h3>
      <div className="p-3 position-relative">
        <Slider {...settings}>
          {categories.map((category) => (
            <div key={category._id} className="px-2">
              <Link to={`/category/${category.slug}`} className="text-decoration-none">
                <div className={style.categoryCard}>
                  <img
                    src={category.image}
                    alt={category.name}
                    className={style.categoryImage}
                  />
                  <h6 className="mt-3 text-dark fw-bold">{category.name}</h6>
                  <button className={style.categoryButton}>
                    عرض التصنيف
                  </button>
                </div>
              </Link>
            </div>
          ))}
        </Slider>
      </div>
    </div>


  );
}

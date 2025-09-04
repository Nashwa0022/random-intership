import React from "react";
import style from './style.module.css'
import Slider from "react-slick";
import slid1 from "../../assets/Home1.jpg";
import slid2 from "../../assets/Home0.2.jpg";
import slid3 from "../../assets/Home0.3.jpg";


export default function MainSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    // speed: 1000,
    autoplaySpeed: 1500,
    cssEase: "linear"
  };
  return (
    <>
      <div className={`container my-4 rounded `}>
        <Slider {...settings}>
          <img className={style.bghig} src={slid1} alt="" />
          <img className={style.bghig} src={slid2} alt="" />
          <img className={style.bghig} src={slid3} alt="" />
        </Slider>
      </div>
    </>
  );
}

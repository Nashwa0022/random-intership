import React from "react";
import style from "./style.module.css";
const AllProductsSkeleton = () => {
  return (
    <div className="container py-4" dir="rtl">
      <h2 className="text-end mb-4 fw-bold">منتجات مختارة</h2>
      <div className="row">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex flex-column align-items-stretch"
          >
            <div className={`${style.product_card} position-relative`}>
              <div
                className={`${style.image_container} ${style.skeleton_box}`}
              ></div>

              <div className="p-3">
                <div
                  className={`${style.skeleton_text} mb-2`}
                  style={{ height: "20px", width: "80%" }}
                ></div>
                <div className="d-flex align-items-center mb-3">
                  <div
                    className={`${style.skeleton_text}`}
                    style={{ width: "40%", height: "18px", marginRight: "8px" }}
                  ></div>
                  <div
                    className={`${style.skeleton_text}`}
                    style={{ width: "30%", height: "18px" }}
                  ></div>
                </div>
                <div className="d-flex gap-2 mt-2">
                  {[...Array(4)].map((_, j) => (
                    <span
                      key={j}
                      className={`${style.color_circle} ${style.skeleton_circle}`}
                    ></span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProductsSkeleton;

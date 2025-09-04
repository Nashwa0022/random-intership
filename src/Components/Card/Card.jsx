import React, { useState, useEffect } from "react";
import style from "../GridList/style.module.css";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { MdRemoveShoppingCart } from "react-icons/md";
import { toast } from "react-hot-toast";

export default function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  // update localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // toggle cart (add/remove)
  const toggleCart = (product) => {
    const isExist = cart.find((item) => item.id === product.id);
    if (isExist) {
      setCart(cart.filter((item) => item.id !== product.id));
      toast.error("❌ تم الحذف من العربة", {
        style: { direction: "rtl" },
      });
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success("✅ تمت الإضافة للعربة", {
        style: { direction: "rtl" },
      });
    }
  };

  return (
    <>
      <h1 className="text-center mt-5 p-3 d-flex justify-content-center align-items-center">
        عربة التسوق
        <FaShoppingCart
          className="me-3 text-primary"
          style={{ width: "45px", height: "45px" }}
        />
      </h1>

      {cart.length === 0 ? (
        <p className="text-danger fs-2 my-3 text-center">العربة فارغة</p>
      ) : (
        <div className="row g-4 mt-5 justify-content-center">
          {cart.map((product, index) => {
            const isInCart = cart.some((item) => item.id === product.id);

            return (
              <div
                key={index}
                className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex flex-column align-items-stretch"
              >
                <div className={`card h-100 position-relative ${style.card}`}>
                  {/* صورة المنتج + overlay */}
                  <div className="card-img w-100 position-relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-100 object-fit-cover"
                      style={{ height: "250px" }}
                    />

                    {/* overlay icons */}
                    <div className={`overlay position-absolute ${style.overlay}`}>
                      <div className="d-flex justify-content-center gap-3">
                        <span className={style.cartIcon}>
                          {isInCart ? (
                            <MdRemoveShoppingCart
                              onClick={() => toggleCart(product)}
                              className="fs-2 my-2 "
                              style={{ cursor: "pointer" }}
                            />
                          ) : (
                            <FaShoppingCart
                              onClick={() => toggleCart(product)}
                              className="fs-2 my-2 text-success"
                              style={{ cursor: "pointer" }}
                            />
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/ProductDetails/${product.id}`}
                    className="text-center"
                  >
                    <button
                      className={`btn border-0 w-100 rounded-0 text-center text-light ${style.detailBtn}`}
                    >
                      عرض التفاصيل
                    </button>
                  </Link>

                  {product.priceAfterDiscount && (
                    <div
                      style={{
                        width: "60px",
                        height: "30px",
                        background: "#8d6e63",
                        top: "0",
                        right: "0px",
                      }}
                      className="discount position-absolute text-white d-flex justify-content-center align-items-center"
                    >
                      <span>20%</span>
                    </div>
                  )}

                  {/* بيانات المنتج */}
                  <div className="card-body text-center">
                    <h5 className="fw-bold mb-1">{product.title}</h5>
                    <div className="d-flex align-items-center justify-content-center gap-2 my-2">
                      {product.priceAfterDiscount ? (
                        <>
                          <del className="text-muted">{product.price} ج.م</del>
                          <span className="fw-bold text-primary">
                            {product.priceAfterDiscount} ج.م
                          </span>
                        </>
                      ) : (
                        <span className="fw-bold text-dark ">
                          {product.price} ج.م
                        </span>
                      )}
                    </div>

                    {/* الألوان */}
                    <div className="d-flex gap-1 mt-2 justify-content-center">
                      {(product.colors || ["red", "blue", "brown", "pink"]).map(
                        (color, i) => (
                          <span
                            key={i}
                            className={style.color_circle}
                            style={{ backgroundColor: color }}
                          ></span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

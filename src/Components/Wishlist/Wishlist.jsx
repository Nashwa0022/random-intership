import React, { useState, useEffect } from "react";
import style from "../GridList/style.module.css";
import { Link } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { toast } from "react-hot-toast";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // toggle wishlist
  const toggleWishlist = (product) => {
    const isExist = wishlist.find((item) => item.id === product.id);
    if (isExist) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      toast.error("تم الحذف من المفضلة");
    } else {
      setWishlist([...wishlist, product]);
      toast.success(" تمت الإضافة للمفضلة");
    }
  };

  // add to card

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const isExist = cart.find((item) => item.id === product.id);
    if (isExist) {
      toast("المنتج موجود بالفعل في العربة", {
        icon: "🛒",
        style: { direction: "rtl" },
      });
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success(" تمت الإضافة إلى العربة", {
        icon: "✅",
        style: { direction: "rtl" },
      });
    }
  };

  return (
    <>
      <h1 className="text-center mt-5  p-3 d-flex justify-content-center align-items-center">
        قائمة المفضلات
        <FaHeart className="me-3 text-danger" />
      </h1>

      {wishlist.length === 0 ? (
        <p className="text-danger fs-2 my-3 text-center">
          قائمة المفضلات فارغة
        </p>
      ) : (
        <div className="row g-4 mt-5 justify-content-center">
          {wishlist.map((product, index) => {
            const isInWishlist = wishlist.some(
              (item) => item.id === product.id
            );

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
                    <div
                      className={`overlay position-absolute ${style.overlay}`}
                    >
                      <div className="d-flex justify-content-center gap-3">
                        <span className={style.cartIcon}>
                          {isInWishlist ? (
                            <FaHeart
                              onClick={() => toggleWishlist(product)}
                              className="fs-2 my-2 text-danger"
                              style={{ cursor: "pointer" }}
                            />
                          ) : (
                            <CiHeart
                              onClick={() => toggleWishlist(product)}
                              className="fs-2 my-2"
                              style={{ cursor: "pointer" }}
                            />
                          )}
                        </span>

                        <span className={style.cartIcon}>
                          <FiShoppingCart
                            onClick={() => addToCart(product)}
                            style={{ cursor: "pointer" }}
                          />
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/ProductDetails/${product.id}`}
                    className="text-center"
                  >
                    <button
                      style={{ background: "#a17c6f" }}
                      className={`btn border-0 btn-primary w-100 rounded-0 text-center ${style.detailBtn}`}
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

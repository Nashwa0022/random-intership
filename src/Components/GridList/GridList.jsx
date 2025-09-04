import { Link, useParams } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { FiShoppingCart } from "react-icons/fi";

import style from "./style.module.css";

const GridList = ({ data }) => {
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  // update localStorage (wishlist & cart)
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // toggle wishlist
  const toggleWishlist = (product) => {
    const isExist = wishlist.find((item) => item.id === product.id);
    if (isExist) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      toast.error(" تم الحذف من المفضلة");
    } else {
      setWishlist([...wishlist, product]);
      toast.success(" تمت الإضافة للمفضلة");
    }
  };

  // add to cart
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

  /// new

  const { slug } = useParams(); // بناخد التصنيف من URL
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // جلب البيانات من db.json باستخدام json-server
  useEffect(() => {
    const fetchData = async () => {
      try {
        // لو فيه slug نفلتر بالـ category
        const res = await fetch(
          slug
            ? `http://localhost:5005/products?category=${slug}`
            : "http://localhost:5005/products"
        );
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("خطأ في جلب المنتجات:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  if (loading) return <div className="text-center">جاري التحميل...</div>;

  return (
    <div className="row p-4">
      {!products ||
        (products.length === 0 && (
          <div className="col-12 text-center">لا توجد منتجات لعرضها</div>
        ))}

      {products?.map((product, index) => {
        const isInWishlist = wishlist.some((item) => item.id === product.id);

        return (
          <div
            key={index}
            className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex flex-column align-items-stretch"
          >
            <div className={`card h-100 position-relative ${style.card} `}>
              <div className="card-img w-100 position-relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-100 object-fit-cover"
                  style={{ height: "250px" }}
                />

                <div className={`overlay position-absolute ${style.overlay}`}>
                  <div className="d-flex justify-content-center gap-3">
                    <span className={style.cartIcon}>
                      {/* heart */}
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
                        style={{ cursor: "pointer" }}
                        onClick={() => addToCart(product)}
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

              <div
                style={{
                  width: "60px",
                  height: "30px",
                  background: "#8d6e63",
                  top: "0",
                  right: "0px",
                }}
                className="discount position-absolute     text-white d-flex justify-content-center align-items-center"
              >
                <span>20%</span>
              </div>
              <div className="card-body text-center">
                <h5 className="fw-bold mb-1">{product.title}</h5>
                <div className="d-flex align-items-center justify-content-center  gap-2 my-2 ">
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
  );
};

export default GridList;

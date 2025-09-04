import style from "./style.module.css";
import React, { useEffect, useState } from "react";
import { useParams, Link , useNavigate } from "react-router-dom";
import productsData from "../../../data/db.json";

export default function ProductDetails() {
  let { id } = useParams();
  const navigate = useNavigate(); // back button
  const [productDetails, setProductDetails] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    // جلب تفاصيل المنتج من db.json
    const product = productsData.products.find((p) => p.id === id);
    setProductDetails(product);
    if (product) {
      // جلب منتجات مرتبطة من نفس الفئة (غير المنتج الحالي)
      const related = productsData.products
        .filter((p) => p.category === product.category && p.id !== id)
        .slice(0, 6);
      setRelatedProducts(related);
    } else {
      setRelatedProducts([]);
    }
  }, [id]);

  return (
    <div className="container py-4" dir="rtl">
      {productDetails ? (
        <>
          {/* تفاصيل المنتج */}
          <div className="row mb-5 mt-5">
            {/* back button */}
            <div className="d-grid gap-2 d-md-flex justify-content-md-end pb-4">
              <button
                  onClick={() => navigate(-1)}
                  className={`btn fw-bold ${style.backbtn} mt-3`}
                >
                  <span role="img" aria-label="back">
                    ↪
                  </span>
                  {" "}
                  العودة للخلف
                </button>
            </div>
            
            <div className={`col-md-5 mb-3`}>
              <img
                src={productDetails.image}
                alt={productDetails.title}
                className={`w-100 rounded shadow ${style.customhover} `}
                style={{ maxHeight: "350px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-7 ">
              <div className="container mr-5">
                <h3 className="fw-bold mb-3">{productDetails.title}</h3>
                <p className="text-muted mb-2">{productDetails.description}</p>
                <p className="mb-2">
                  <span className="fw-bold">الفئة : </span>{" "}
                  {productDetails.category}
                </p>
                <div className="d-flex align-items-center gap-3 mb-2">
                  {productDetails.priceAfterDiscount ? (
                    <>
                      <span className="fw-bold text-muted">
                        <del>{productDetails.price} ج.م</del>
                      </span>
                      <span className="fw-bold text-success">
                        {productDetails.priceAfterDiscount} ج.م
                      </span>
                    </>
                  ) : (
                    <span className="fw-bold">{productDetails.price} ج.م</span>
                  )}
                </div>
                <div className="mt-2 mb-4">
                  <span className="text-warning fw-bold">
                    <i className="fas fa-star"></i> {productDetails.rating}
                  </span>
                </div>
                <div className="d-flex flex-column align-items-start gap-2">
                  <Link
                    to={`/3dmodel/${id}`}
                    className={`btn fw-bold ${style.customhover}`}
                    style={{ backgroundColor: "whitesmoke" }}
                  >
                    3D 🪑
                  </Link>
                  <button
                    className={`btn fw-bold ${style.cartbutton}`}
                  >
                    إضافة إلى السلة{" "}
                    <span role="img" aria-label="cart">
                      🛒
                    </span>
                  </button>
                  
                  {/* <Link
                    to="/"
                    className={`btn fw-bold ${style.customhover}`}
                  >
                    العوده إلى الشاشه الرئيسيه
                  </Link> */}
                  
                </div>
              </div>
            </div>
          </div>
          {/* جدول تفاصيل المنتج  */}
          <div className="container me-0 col-lg-6 my-4">
            <h4 className="my-4  text-end fw-bold">المواصفات :</h4>
            <table className="table table-responsive table-bordered border-dark   m-0">
              <thead className="table-light table-bordered border-dark ">
                <tr>
                  <th className="rounded-top-end ">الميزة</th>
                  <th className="rounded-top-start ">التفاصيل</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>الطول</td>
                  <td>{productDetails.length}</td>
                </tr>
                <tr>
                  <td>العرض</td>
                  <td>{productDetails.Width}</td>
                </tr>
                <tr>
                  <td>الارتفاع</td>
                  <td>{productDetails.hight}</td>
                </tr>
                <tr>
                  <td>اللون</td>
                  <td>{productDetails.color}</td>
                </tr>
                <tr>
                  <td>الوزن</td>
                  <td>{productDetails.weight}</td>
                </tr>
                <tr>
                  <td>نوع الخشب</td>
                  <td>{productDetails.material}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* المنتجات المرتبطة */}
          {relatedProducts.length > 0 && (
            <div className="mt-5">
              <h4 className="my-4 text-end fw-bold">منتجات ذات صلة</h4>
              <div className="row">
                {relatedProducts.map((product) => (
                  <div key={product.id} className="col-lg-4 col-md-6 mb-4">
                    <Link
                      to={`/ProductDetails/${product.id}`}
                      className="text-decoration-none"
                    >
                      <div
                        className={`card shadow-sm border-0 position-relative text-end h-100 ${style.customhover}`}
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-100 rounded"
                          style={{ height: "160px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                          <h6 className="fw-bold text-truncate my-4">
                            {product.title}
                          </h6>
                          <div className="d-flex justify-content-between align-items-center">
                            {product.priceAfterDiscount ? (
                              <>
                                <span className="fw-bold text-muted">
                                  <del>{product.price} ج.م</del>
                                </span>
                                <span className="fw-bold text-success">
                                  {product.priceAfterDiscount} ج.م
                                </span>
                              </>
                            ) : (
                              <span className="fw-bold">
                                {product.price} ج.م
                              </span>
                            )}
                            <span className="text-warning ms-2">
                              <i className="fas fa-star"></i> {product.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <h4 className="text-center">جارٍ تحميل البيانات...</h4>
      )}
    </div>
  );
}

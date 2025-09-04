import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import productsData from "../../../data/db.json";
import ThreeDModel from "../../Components/threeD/threeDModel.jsx";

export default function Model3DPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = productsData.products.find(p => p.id === id);
    setProduct(foundProduct);
  }, [id]);

  if (!product) {
    return (
      <h4 className="text-center mt-5" style={{ fontWeight: "bold" }}>
        ⏳ جارٍ تحميل بيانات الموديل 3D...
      </h4>
    );
  }

  return (
    <div className="container py-4" dir="rtl">
      <div className="mb-4">
        <Link
  to={`/ProductDetails/${id}`}
  style={{
    backgroundColor: "#8d6e63",
    border: "none",
    padding: "10px 20px",
    borderRadius: "20px",
    fontWeight: "bold",
    color: "#fff",
    fontSize: "18px",
    marginTop: "8px",
    transition: "all 0.3s ease",
    cursor: "pointer",
    textDecoration: "none",
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.backgroundColor = "#6d4c41";
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.2)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.backgroundColor = "#8d6e63";
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
   العودة لتفاصيل المنتج
</Link>

        
      </div>

      <ThreeDModel product={product} />
    </div>
  );
}

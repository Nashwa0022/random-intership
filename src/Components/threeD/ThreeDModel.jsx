import React, { useEffect, useState } from "react";

export default function ThreeDModel({ product }) {
  const [loadedProduct, setLoadedProduct] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // تحميل مكتبة model-viewer لو مش موجودة
    if (!window.customElements.get("model-viewer")) {
      const script = document.createElement("script");
      script.type = "module";
      script.src =
        "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
      document.body.appendChild(script);
    }

    // التشييك لو الجهاز موبايل
    const checkMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    setIsMobile(checkMobile);
  }, []);

  useEffect(() => {
    if (product) {
      console.log("🟢 Product received in ThreeDModel:", product);
      setLoadedProduct(product);
    }
  }, [product]);

  if (!loadedProduct) {
    return (
      <div style={{ textAlign: "center", marginTop: "20px", fontWeight: "bold" }}>
        ⏳ جاري تحميل نموذج 3D...
      </div>
    );
  }

  if (!loadedProduct.model3d) {
    return (
      <div
        style={{
          marginTop: "15px",
          padding: "15px",
          backgroundColor: "#f8d7da",
          border: "1px solid #f5c2c7",
          color: "#842029",
          borderRadius: "10px",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        ⚠️ هذا المنتج لا يحتوي على موديل 3D
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2
        style={{
          marginBottom: "20px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        جرّب {loadedProduct.title} في غرفتك
      </h2>

      {/* مركز الموديل */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        <model-viewer
          src={loadedProduct.model3d}
          alt={loadedProduct.title}
          auto-rotate
          camera-controls
          ar
          ar-modes="webxr scene-viewer quick-look"
          environment-image="neutral"
          style={{
            width: "100%",
            maxWidth: "1000px",
            height: "65vh", // بدل px عشان يكون ريسبونسيف
            borderRadius: "15px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
            backgroundColor: "transparent",
          }}
        ></model-viewer>
      </div>

      {/* زر AR */}
      {isMobile ? (
        <button
          slot="ar-button"
          style={{
            backgroundColor: "#8d6e63",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 24px",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "15px",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#6d4c41")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#8d6e63")}
        >
          📱 جرّب في الغرفة
        </button>
      ) : (
        <div
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            backgroundColor: "#eee",
            borderRadius: "8px",
            display: "inline-block",
            fontWeight: "bold",
            color: "#444",
          }}
        >
          ⚠️ AR متاح فقط على الموبايل
        </div>
      )}
    </div>
  );
}

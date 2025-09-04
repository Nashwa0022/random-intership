
import React, { useState } from "react";
import { Button } from "react-bootstrap";
import styles from "./styles.module.css";

const Heading = () => {
  const [inputQuery, setInputQuery] = useState("");
  const { container, btns, secRow, firstRow, searchInput } = styles;

  const handleInputQuery = (e) => {
    setInputQuery(e.target.value);
  };

  return (
    <div className={`${container}`}>
      <div className="text-center mb-4">
        <h1 className="mb-3">مرحبا بك في لوحة تحكم المديرين</h1>
        <p style={{ color: "#454545", fontWeight: "400" }}>
          تتبع وتحليل أداء المنتجات والموردين بسهولة.
        </p>
      </div>

      <div className="w-100 mb-4">
        <input
          type="text"
          placeholder="ابحث عن منتج..."
          className={`form-control ${searchInput}`}
          onChange={handleInputQuery}
          value={inputQuery}
        />
      </div>

      <div className={`${btns}`}>
        <div className={`${firstRow} mb-3`}>
          <Button variant="success" className="flex-fill">اضافة منتج</Button>
          <Button variant="outline-success" className="flex-fill">تحميل التقارير</Button>
        </div>

        <div className={`${secRow}`}>
          <Button variant="success" className="flex-fill">الإحصائيات</Button>
          <Button variant="success" className="flex-fill">التفاعلات</Button>
          <Button variant="success" className="flex-fill">ملخص الأداء</Button>
        </div>
      </div>
    </div>
  );
};

export default Heading;
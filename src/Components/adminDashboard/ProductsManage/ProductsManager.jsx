
import React from "react";
import styles from "./styles.module.css";
import { Button, Card } from "react-bootstrap";

const ProductsManager = () => {
  const { btns, cardContainer, productCard } = styles;
  const cardItems = [
    {
      id: 1,
      image: "/D2.jpg",
      title: "سرير كبير مع اتنين كومودينو",
      price: "ج.م10500",
      quantity: 3,
    },
    {
      id: 2,
      image: "/D4.jpg",
      title: "غرفه اطفال كامله",
      price: "ج.م 8000",
      quantity: 0,
    },
    {
      id: 3,
      image: "/D3.jpg",
      title: "دولاب غرفه نوم موديرن زجاج",
      price: "ج.م 9000",
      quantity: 12,
    },
  ];

  return (
    <div className="d-flex flex-column align-items-center gap-4 mt-4">
      <h1 className="text-center">المنتجات المتاحة</h1>
      
      <div className={`${btns} d-flex flex-column flex-sm-row gap-2 w-100 justify-content-center`}>
        <Button variant="success" className=" w-sm-auto">اضافة منتج</Button>
        <Button variant="outline-success" className=" w-sm-auto">تنزيل الكتالوج</Button>
      </div>

      <div className={`${cardContainer} w-100`}>
        {cardItems.map((item) => (
          <div className={`${productCard} `} key={item.id}>
            <Card className="h-100 ">
              <Card.Img
                variant="top"
                src={item.image}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="flex-grow-1">{item.title}</Card.Title>
                <Card.Title className="text-success">{item.price}</Card.Title>
                <span
                  className="mb-3 d-block"
                  style={{
                    color: item.quantity > 3 ? "green" : "red",
                    fontWeight: "600"
                  }}
                >
                  {item.quantity > 0
                    ? `متبقي ${item.quantity} قطعة`
                    : "لا يوجد"}
                </span>
                <div className="d-flex gap-2 justify-content-end mt-auto">
                  <Button variant="danger" size="sm" className="flex-fill">حذف</Button>
                  <Button variant="primary" size="sm" className="flex-fill">تعديل</Button>
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsManager;
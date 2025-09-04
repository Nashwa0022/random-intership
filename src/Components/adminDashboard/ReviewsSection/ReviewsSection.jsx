import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import styles from "./styles.module.css"; 

const reviews = [
  {
    name: "محمد",
    text: "أنا معجب بالتصميم الأنيق لهذا المنتج.",
    stars: 5,
    img: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    name: "حنين",
    text: "قيمة جيدة مقابل السعر.",
    stars: 5,
    img: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    name: "عمار",
    text: "تجربة تسوق سهلة وسريعة.",
    stars: 5,
    img: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    name: "ملك",
    text: "سأعيد الشراء بالتأكيد.",
    stars: 5,
    img: "https://randomuser.me/api/portraits/women/4.jpg",
  },
];

const ReviewsSection = () => {
  return (
    <Container className="py-5 mt-5">
      <Row className="align-items-center flex-column-reverse flex-lg-row  justify-content-between">
        <Col lg={6}>
          <Row className="g-3">
            {reviews.map((review, idx) => (
              <Col xs={6} key={idx}>
                <Card className={styles.reviewCard}>
                  <Card.Body>
                    <div className="mb-2 text-warning d-flex justify-content-end">
                      {[...Array(review.stars)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <Card.Title className="mb-1 d-flex align-items-center justify-content-end gap-2">
                      <span>{review.name}</span>
                      <img
                        src={review.img}
                        alt={review.name}
                        width={30}
                        height={30}
                        className="rounded-circle"
                      />
                    </Card.Title>
                    <Card.Text className="text-end">{review.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
        <Col lg={6} className="text-center text-lg-end mb-4 mb-lg-0">
          <h1 className="fw-bold mb-3 ">أبرز التقييمات</h1>
          <p className="text-muted mb-4 ">اقرأ ما يقوله العملاء عن المنتجات.</p>
          <div className="d-flex justify-content-center justify-content-lg-center gap-3 flex-wrap">
            <Button variant="success" className="flex-grow-1">عرض المزيد</Button>
            <Button variant="outline-success" className="flex-grow-1">أضف مراجعة</Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ReviewsSection;

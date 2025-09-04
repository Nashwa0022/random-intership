import { Card, Badge, Image, Dropdown, Button } from "react-bootstrap";

const ProductCard = () => {
  return (
    <Card className="shadow-sm rounded mb-3" style={{ maxWidth: "700px", margin: "auto" }}>
      <Card.Header className="d-flex justify-content-between align-items-center bg-white border-0">
        <div className="d-flex align-items-center gap-2">
          <Image
            src="https://avatar.iran.liara.run/public/5" 
            roundedCircle
            width={40}
            height={40}
          />
          <div className="text-end">
            <div className="fw-semibold">محمد...</div>
            <div className="text-muted" style={{ fontSize: "12px" }}>قبل 2 ساعة</div>
          </div>
        </div>

        <Dropdown align="end">
          <Dropdown.Toggle
            variant="light"
            className="border-0 p-0"
            style={{ fontSize: "24px", lineHeight: 1 }}
          >
            ...
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item>تعديل</Dropdown.Item>
            <Dropdown.Item>حذف</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Card.Header>

      <Card.Img
        variant="top"
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" // استخدم صورتك الحقيقية هنا
        alt="منتج"
      />

      <Card.Body className="text-end">
        <Card.Text className="fw-semibold fs-6">
          لقد أضفنا منتجات جديدة!
        </Card.Text>
        <div className="d-flex justify-content-end gap-2">
          <Badge bg="success">جديد</Badge>
          <Badge bg="secondary">مورد</Badge>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;

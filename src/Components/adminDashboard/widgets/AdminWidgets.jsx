import { Button } from "react-bootstrap";

const AdminWidgets = () => {
  const stats = [
    {
      label: "معدل التسليم",
      value: "95%",
      change: "+2%",
      changeColor: "text-success",
    },
    {
      label: "معدل الطلبات",
      value: "2000",
      change: "-10%",
      changeColor: "text-danger",
    },
    {
      label: "عدد الموردين",
      value: "150",
      change: "+5%",
      changeColor: "text-success",
    },
  ];

  return (
    <div className="bg-white rounded shadow-sm " dir="rtl">
      <div className="mb-4 text-end">
        <h3 className="fw-bold">إحصائيات الموردين</h3>
        <p className="text-muted">تتبع أداء الموردين والمنتجات.</p>
      </div>

      <div className="d-flex  gap-2 mb-4">
        <div className={`d-flex gap-2`}>
          <Button variant="success">عرض المزيد</Button>
          <Button variant="outline-success">تحميل البيانات</Button>
        </div>
      </div>

      <div className="row text-end">
        {stats.map((stat, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card border-light shadow-sm h-100">
              <div className="card-body">
                <p className="card-text text-muted mb-1">{stat.label}</p>
                <h5 className="card-title fw-bold">{stat.value}</h5>
                <small className={stat.changeColor}>{stat.change}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminWidgets;

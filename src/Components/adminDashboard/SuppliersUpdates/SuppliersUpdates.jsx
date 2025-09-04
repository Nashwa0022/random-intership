import styles from "./styles.module.css";
import { Button } from "react-bootstrap";
const SuppliersUpdates = () => {
  const { container ,cards} = styles;
  const stats = [
    {
        icon: "📊",
      title: "تحليل البيانات",
      description: "الموردة صوفيا",
      note: "زيادة بنسبة %10",
    },
    {
        icon: "📝",
      title: "تحديث بيانات المورد",
      description: "مورد معتصم",
      note: "تم التحديث أمس",
    },
  ];
  return (
    <div className={`container  d-flex gap-5 py-5 align-items-center flex-wrap ${container} `}>
      <div className={`${cards} d-flex gap-3`}>
        {stats.map((stat, index) => (
          <div key={index} className=" p-3" style={{ width: "18rem" }}>
            <div className="d-flex flex-column align-items-center ">
            <span className="icon" style={{ fontSize: "3rem", color: "#007bff" }}>
                {stat.icon}
            </span>
              <h5 >{stat.title}</h5>
              <p className="text-muted">{stat.description}</p>
              <p className="text-success">{stat.note}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex flex-column gap-2 ">
        <h1 className="fw-bold  ">تحديثات الموردين</h1>
        <p className="text-muted ">احصل على آخر الأخبار من الموردين.</p>
        <Button variant="success" >
          عرض المزيد
        </Button>
      </div>
    </div>
  );
};

export default SuppliersUpdates;

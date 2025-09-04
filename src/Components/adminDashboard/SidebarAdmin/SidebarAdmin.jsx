import { FaHome, FaBoxOpen, FaChartLine, FaPhone, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";

const SidebarAdmin = () => {
  const links = [
    { name: "الصفحة الرئيسية", icon: <FaHome />, to: "/" },
    { name: "المنتجات", icon: <FaBoxOpen />, to: "/products" },
    { name: "التقارير", icon: <FaChartLine />, to: "/reports" },
    { name: "الدعم", icon: <FaPhone />, to: "/support" },
    { name: "الإعدادات", icon: <FaCog />, to: "/settings" },
  ];

  return (
    
      <ul className="p-0 mt-5">
        {links.map((link, index) => (
          <li key={index} className={`${styles.sidebarItem} d-flex justify-content-between align-items-center mb-2`}>
            <Link to={link.to} className={styles.link}>
              <span className="ms-2">{link.icon}</span>
              <p>{link.name}</p>
            </Link>
          </li>
        ))}
      </ul>
  );
};

export default SidebarAdmin;

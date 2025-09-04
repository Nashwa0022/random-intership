import { Outlet } from "react-router-dom"
import NavbarAdmin from "../../adminDashboard/NavbarAdmin/NavbarAdmin"
import styles from "./styles.module.css"
import SidebarAdmin from "../../adminDashboard/SidebarAdmin/SidebarAdmin";
const AdminLayout = () => {
  const {sidebar,wrapper,navbar,container} = styles;
  return (
<div className={container} dir="rtl">
  <div className={navbar}>
    <NavbarAdmin />
  </div>

  <div className="d-flex">
    <div className={`${sidebar} `}>
      <SidebarAdmin />
    </div>
    <div className={wrapper}>
      <Outlet />
    </div>
  </div>
</div>

  )
}

export default AdminLayout
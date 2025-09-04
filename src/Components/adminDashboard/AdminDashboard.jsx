
import FooterAdmin from "./Footer/FooterAdmin";
import Heading from "./Heading/HeadingAdmin";
import ProductsManager from "./ProductsManage/ProductsManager";
import ReviewsSection from "./ReviewsSection/ReviewsSection";
import SocialPosts from "./SocialPosts/SocialPosts";
import AdminStatistics from "./Statistics/AdminStatistics";
import styles from "./styles.module.css"
import SuppliersUpdates from "./SuppliersUpdates/SuppliersUpdates";

const AdminDashboard = () => {
  const {container} = styles;
  return (
    <div className={`${container}`}>

      <Heading/>
      <AdminStatistics/>
      <ProductsManager/>
      <ReviewsSection/>
      <SuppliersUpdates/>

      <SocialPosts/>

      <div className="mt-8 ">
        <FooterAdmin />
        </div>
    </div>
  )
}

export default AdminDashboard
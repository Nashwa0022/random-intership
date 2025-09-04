import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";


const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };


  return (
    <div className="dashboard-container">
      <h2>مرحباً {user?.username || "User"} في مؤسسة هاني الشرقاوي👋</h2>
      <p>يسعدنا انضمامك إلينا استمتع بتجربة تسوّق مريحة واكتشف أفضل قطع الأثاث التي تضيف لمسة جمال إلى منزلك.</p>

      {/* زرار الفيدباك اللي مربوط بالصفحة */}
      <div className="feedback-link-container">
        <Link to="/feedback" className="feedback-button">
          ✉️ إرسال ملاحظة
        </Link>
      </div>


      <button onClick={handleLogout} className="logout-btn">
        تسجيل الخروج
      </button>
    </div>
  );
};

export default Dashboard;
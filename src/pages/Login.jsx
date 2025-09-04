import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().email("البريد الإلكتروني غير صالح").required("البريد الإلكتروني مطلوب"),
    password: Yup.string().required("كلمة المرور مطلوبة"),
  });

  const onSubmit = (values, { setSubmitting, setErrors }) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === values.email && u.password === values.password
    );

    if (!user) {
      setErrors({ email: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
      setSubmitting(false);
      return;
    }

    const updatedUser = {
      ...user,
      image: user.image || "https://i.imgur.com/your-default-avatar.png", // صورة افتراضية
    };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    navigate("/dashboard");

  };

  return (
    <div className="form-container">
      <h2>تسجيل الدخول</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form>
          <div className="form-field">
            <label>البريد الإلكتروني</label>
            <Field type="email" name="email" />
            <ErrorMessage name="email" component="div" className="error" />
          </div>

          <div className="form-field">
            <label>كلمة المرور</label>
            <Field type="password" name="password" />
            <ErrorMessage name="password" component="div" className="error" />
          </div>



          {/* اللينك والبوكس مش مربوط بحاجه معينه (شكل بس) */}
          <div className="remember-forforgot">
            <label className="remember-label">
              <input type="checkbox" />
              تذكرني
            </label>
            <a href="#">نسيت كلمة المرور؟</a>
          </div>


          <button type="submit" className="submit-btn">دخول</button>
        </Form>
      </Formik>
      <div className="link">
        ليس لديك حساب؟ <Link to="/signup">إنشاء حساب</Link>
      </div>
    </div>
  );
};

export default Login;





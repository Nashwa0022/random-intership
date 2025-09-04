import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";



const SignUp = () => {
  const navigate = useNavigate();

  const initialValues = {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  };

  const validationSchema = Yup.object({
    username: Yup.string().min(10, "اسم المستخدم يجب أن تكون 10 أحرف على الأقل").required("اسم المستخدم مطلوب"),
    email: Yup.string().email("البريد الإلكتروني غير صالح").required("البريد الإلكتروني مطلوب"),
    password: Yup.string()
      .min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل")
      .required("كلمة المرور مطلوبة"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "كلمتا المرور غير متطابقتين")
      .required("يرجى تأكيد كلمة المرور"),

    //نوع الحساب 
    role: Yup.string()
      .oneOf(["user", "supplier"], "يرجى اختيار نوع الحساب")
      .required("نوع الحساب مطلوب"),


  });

  const onSubmit = (values, { setSubmitting, setErrors }) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find((user) => user.email === values.email);
    if (existingUser) {
      setErrors({ email: "هذا البريد مسجل بالفعل" });
      setSubmitting(false);
      return;
    }

    const newUser = {
      username: values.username,
      email: values.email,
      password: values.password,
      role: values.role,
      image: "https://i.imgur.com/your-default-avatar.png", // صورة افتراضية
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    navigate("/dashboard");
  };

  return (
    <div className="form-container">
      <h2>إنشاء حساب</h2>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
        <Form>

          <div className="form-field">
            <label>الأسم بالكامل</label>
            <Field type="text" name="username" placeholder="اسم المستخدم" />
            <ErrorMessage name="username" component="div" className="error" />
          </div>

          <div className="form-field">
            <label>البريد الإلكتروني</label>
            <Field type="email" name="email" placeholder="البريد الإلكتروني" />
            <ErrorMessage name="email" component="div" className="error" />
          </div>

          <div className="form-field">
            <label>كلمة المرور</label>
            <Field type="password" name="password" placeholder="أدخل كلمة المرور" />
            <ErrorMessage name="password" component="div" className="error" />
          </div>

          <div className="form-field">
            <label>تأكيد كلمة المرور</label>
            <Field type="password" name="confirmPassword" placeholder="تأكيد كلمة المرور" />
            <ErrorMessage name="confirmPassword" component="div" className="error" />
          </div>



          {/* نوع الحساب */}
          <div className="form-field role-choice">
            <label>نوع الحساب</label>
            <div className="role-options">
              <label>
                <Field type="radio" name="role" value="user" />
                مستخدم
              </label>

              <label>
                <Field type="radio" name="role" value="supplier" />
                مورد
              </label>
            </div>
            <ErrorMessage name="role" component="div" className="error" />
          </div>


          <button type="submit" className="submit-btn">تسجيل</button>
        </Form>
      </Formik>


      <div className="link">
        لديك حساب بالفعل؟ <Link to="/signin">تسجيل الدخول</Link>
      </div>
    </div>
  );
};

export default SignUp;

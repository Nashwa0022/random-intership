import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './style.module.css';

// validation
const validationSchema = Yup.object({
  name: Yup.string()
    .required(' الاسم مطلوب')
    .min(3, ' الاسم يجب أن يحتوي على 3 أحرف على الأقل')
    .max(50, ' الاسم يجب ألا يزيد عن 50 حرف'),

  email: Yup.string()
    .required(' البريد الإلكتروني مطلوب')
    .email('صيغة البريد الإلكتروني غير صحيحة')
    .min(3, ' البريد الإلكتروني غير صالح')
    .max(100, ' البريد الإلكتروني طويل جدًا'),

  subject: Yup.string()
    .max(100, ' الموضوع يجب ألا يتجاوز 100 حرف'),

  message: Yup.string()
    .required(' الرسالة مطلوبة')
    .max(1000, ' الاسم يجب ألا يزيد عن 1000 حرف'),
});

const ContactUsComplete = () => {
  const [submissionMessage, setSubmissionMessage] = useState('');

  const initialValues = { name: '', email: '', subject: '', message: '', };

  const onSubmit = (values, { setSubmitting, resetForm }) => {
    setSubmissionMessage('⚠️سجل الدخول اولا');

    setTimeout(() => {
      setSubmissionMessage('');
      resetForm();
    }, 8000);

    setSubmitting(false);
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.contactCard}>
        <h2 className={styles.title}>تواصل معنا</h2>
        <div className={styles.contentWrapper}>

          {submissionMessage && (
            <div className={styles.loginToast}>
              {submissionMessage}
            </div>
          )}


          {/* contact us form */}

          <div className={styles.formSection}>
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit} >

              <Form>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>الاسم</label>
                  <Field name="name" type="text" className={styles.input} />
                  <ErrorMessage name="name" component="div" className={styles.error} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>البريد الإلكتروني</label>
                  <Field name="email" type="email" className={styles.input} />
                  <ErrorMessage name="email" component="div" className={styles.error} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.label}>الموضوع</label>
                  <Field name="subject" type="text" className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>الرسالة</label>
                  <Field name="message" as="textarea" className={styles.textarea} rows="5" />
                  <ErrorMessage name="message" component="div" className={styles.error} />
                </div>

                <button type="submit" className={styles.submitBtn}>إرسال</button>

                <div className={styles.linkContainer}>
                  هل لديك حساب؟ <a href="#" className={styles.loginLink}>سجل الدخول</a>
                </div>
              </Form>
            </Formik>
          </div>

          {/* ===== map ===== */}

          <div className={styles.infoSection}>
            <div className={styles.mapContainer}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1055162.9293101125!2d31.865930907387337!3d29.692283084712606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458342722109f49%3A0x8164db4d10cac6c!2z2K3ZhNmI2KfZhtiMINit2YTZiNin2YYg2KfZhNio2YTYr9iMINmC2LPZhSDYrdmE2YjYp9mG2Iwg2YXYrdin2YHYuNipINin2YTZgtin2YfYsdip4oCs!5e0!3m2!1sar!2seg!4v1741649907681!5m2!1sar!2seg"
                className={styles.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsComplete;
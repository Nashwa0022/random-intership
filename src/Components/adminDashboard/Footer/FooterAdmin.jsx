import styles from "./styles.module.css";

const FooterAdmin = () => {
    const { link } = styles;
  return (
    <footer className="bg-gray-800 text-white py-4 mt-8">
        <div className="container mx-auto text-center mt-4">
            <a href="/privacy-policy" className={`mx-3 ${link}`}>شروط الخدمة</a>
            <a href="/terms-of-service" className={`mx-3 ${link}`}>سياسة الخصوصية</a>
            <a href="/contact" className={`mx-3 ${link}`}>جميع الحقوق محفوظة © 2025</a>
        </div>        
    </footer>
  )
}

export default FooterAdmin
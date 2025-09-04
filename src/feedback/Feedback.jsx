import React, { useState, useEffect } from "react";
import "./Feedback.css";
import NavbarFeedback from "../Components/NavbarFeedback";

const Feedback = () => {
    const [comment, setComment] = useState("");
    const [formComment, setFormComment] = useState("");
    const [feedbackList, setFeedbackList] = useState([]);
    const [visibleCount, setVisibleCount] = useState(8);
    const [currentUser, setCurrentUser] = useState(null);

    // تحميل بيانات المستخدم من localStorage
    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem("currentUser"));
        if (userData) {
            setCurrentUser(userData);
        }
    }, []);

    const addFeedback = (text) => {
        if (text.trim() === "") return;

        const newFeedback = {
            id: Date.now(),
            name: currentUser?.username || "مستخدم",
            avatar:
                currentUser?.image ||
                "https://cdn-icons-png.flaticon.com/512/3177/3177440.png",  //صوره افتراضي 
            rating: 4,  //افتراضي لعدم وجود بوش ل التقييم
            comment: text,
        };

        setFeedbackList([newFeedback, ...feedbackList]);
    };

    const handleTopSubmit = () => {
        addFeedback(comment);
        setComment("");
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        addFeedback(formComment);
        setFormComment("");
    };

    const showMore = () => {
        setVisibleCount((prev) => prev + 4);
    };

    return (
        <div className="feedback-page">
            <NavbarFeedback />

            {/* القسم العلوي */}
            <section className="feedback-header">
                <div className="feedback-form1-section">
                    <h2>نحن نقدر رأيك!</h2>
                    <p>شاركنا اقتراحك وساعدنا على التحسين.</p>
                    <input
                        type="text"
                        placeholder="اكتب تعليقاتك هنا ....."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                    <button className="send-feedback-btn" onClick={handleTopSubmit}>
                        إرسال الملاحظات
                    </button>
                </div>
            </section>

            {/* أزرار الفلاتر */}
            <section>
                <div className="filter-buttons">
                    <button>اقتراحات</button>
                    <button>الاقدم</button>
                    <button>الاحدث</button>
                    <button>جميع التقييمات</button>
                </div>
            </section>
            {/* اراء العملاء */}
            {/* كروت الفيدباك */}
            <section className="feedback-cards-section">
                {feedbackList.slice(0, visibleCount).map((item) => (
                    <div className="feedback-display-card" key={item.id}>
                        <div className="feedback-card-header">
                            <div className="user-info-right">
                                <img src={item.avatar} alt="User" />
                                <span>{item.name}</span>
                            </div>
                            <div className="rating-left">
                                {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
                            </div>
                        </div>
                        <p className="comment-text">{item.comment}</p>
                    </div>
                ))}

                {feedbackList.length > visibleCount && (
                    <div className="show-more-wrapper">
                        <button className="show-more-btn" onClick={showMore}>
                            عرض المزيد
                        </button>
                    </div>
                )}
            </section>

            {/* نموذج الملاحظات */}
            <section className="feedback-form-section">
                <div className="feedback-card">
                    <div className="feedback-header1">
                        <svg className="feedback-icon">...</svg>
                        <div className="feedback-text">
                            <h2 className="feedback-title">نموذج الملاحظات</h2>
                            <p className="feedback-subtext">تعليقك مهم بالنسبة لنا</p>
                        </div>
                    </div>

                    <form className="feedback-form" onSubmit={handleFormSubmit}>
                        <label htmlFor="comment">تعليق :</label>
                        <textarea
                            id="comment"
                            placeholder="اكتب ملاحظتك هنا ....."
                            value={formComment}
                            onChange={(e) => setFormComment(e.target.value)}
                        />
                        <div className="form-buttons">
                            <button type="submit" className="btn-main">
                                إرسال
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* الفوتر */}
            <footer className="footer">
                <div className="footer-links-right">
                    <a href="#">شروط الخدمة</a>
                    <a href="#">سياسة الخصوصية</a>
                </div>
                <div className="footer-links-left">
                    <p>© 2025 جميع الحقوق محفوظة</p>
                </div>
            </footer>
        </div>
    );
};

export default Feedback;

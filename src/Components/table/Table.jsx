import React, { useState } from "react";
import img1 from '../../assets/d.jpg';
import img2 from '../../assets/T6.jpg';
import img3 from '../../assets/T7.jpg';
import img4 from '../../assets/T2.jpg';

const ImageGallery = () => {
  const images = [
    {
      id: 1,
      src: img1,
      alt: "ديكور حائط مودرن",
      title: "تصميم ديكورات حوائط مودرن",
      description: `نقدم تصميمات مودرن فريدة من نوعها تناسب الذوق العصري، باستخدام خامات مثل الـ PVC وورق الحائط ثلاثي الأبعاد. نركز على التنسيق بين الألوان والإضاءة لخلق أجواء أنيقة ومريحة في الغرف والمعيشة.`,
    },
    {
      id: 2,
      src: img2,
      alt: "جبس بورد",
      title: "ديكورات جبس بورد متكاملة",
      description: `ننفذ ديكورات جبس بورد للحائط بأسلوب هندسي دقيق، مع إمكانية دمج الإضاءة المخفية والنيشات المودرن. الجبس بورد يضفي بعدًا فنيًا ويُستخدم لتقسيم المساحات أو إضافة طابع فاخر للحائط.`,
    },
    {
      id: 3,
      src: img3,
      alt: "أعمال خشبية للحائط",
      title: "أعمال خشبية لحوائط داخلية",
      description: `الخشب يمنح الحائط إحساسًا بالدفء والفخامة. نقدم لك تصاميم فريمات خشبية، أو ألواح حائط كاملة من الخشب الطبيعي أو الصناعي، مع تشطيبات متعددة تلائم الطابع الكلاسيكي أو الحديث.`,
    },
    {
      id: 4,
      src: img4,
      alt: "دهانات وزخارف",
      title: "دهانات وزخارف فنية للحائط",
      description: `نوفر تشكيلة من الدهانات الديكورية مثل الفلفت، المايكا، الاستوكو، والتعتيق. هذه التقنيات تضيف للحائط طابعًا فنيًا مميزًا يناسب غرف الاستقبال والنوم، مع إمكانية تنفيذ نقوش وزخارف يدوية.`,
    },
  ];

  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="container my-5">
      <div className="row g-5">
       <div
  className="col-md-6 shadow-sm rounded bg-light d-flex flex-column justify-content-between"
  style={{ minHeight: "15px", maxHeight: "415px", padding: "20px" }}
>
  <div>
    <h2 className="fw-bold mb-3 text-end">{mainImage.title}</h2>
    <p
      className="text-muted lh-lg text-end"
      style={{ whiteSpace: "pre-line", fontSize: "18px" }}
    >
      {mainImage.description}
    </p>
  </div>

  <div className="d-flex justify-content-end mt-4">
    <button
      className="btn"
      style={{ backgroundColor: "#25D366", color: "white" }}
      onClick={() => window.open('https://wa.me/201280171848', '_blank')}
    >
      <i className="bi bi-whatsapp me-2"></i>
       تواصل معي على واتساب ان كنت مهتم  
    </button>
  </div>
</div>


        {/* images*/}
        <div className="col-md-6">
          <div className="card shadow-lg p-2 mb-3 bg-white rounded">
            <img
              src={mainImage.src}
              alt={mainImage.alt}
              className="img-fluid rounded"
              style={{ width: "100%", height: "400px", objectFit: "cover" }}
            />
          </div>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            {images.map((image) => (
              <img
                key={image.id}
                src={image.src}
                alt={image.alt}
                className={`img-thumbnail ${mainImage.id === image.id ? "border-primary border-3" : ""}`}
                style={{ width: "100px", height: "70px", objectFit: "cover", cursor: "pointer" }}
                onClick={() => setMainImage(image)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;

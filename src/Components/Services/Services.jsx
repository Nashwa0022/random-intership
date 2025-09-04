import React from 'react'
import style from './style.module.css'
import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <>
      <div className={`container my-5 ${style.dir}`}>
        <h3 className='text-center mb-5 '>خدمات التركيب والصيانة</h3>
        <div className="row">

          <div className={`col-md-3  mb-4 ${style.cardHover}`}>
            <div className={`${style.bgIMG1} ${style.bgIMG2}  position-relative rounded-2 overflow-hidden`}>
              <div className={`${style.layer} position-relative`}>
                <h4 className='text-center text-light pt-3 fw-bold'>تركيب ديكورات حوائط</h4>
                <div className='position-absolute bottom-0 start-50 translate-middle-x mb-3'>
                  <Link to={'/Wall'} className={`btn text-light px-4 py-2 fw-bold ${style.btn}`} style={{ fontSize: '16px', padding: '6px 28px', whiteSpace: 'nowrap' }}>تفاصيل أكثر</Link>

                </div>
              </div>
            </div>
          </div>

          <div className={`col-md-3  mb-4 ${style.cardHover}`}>
            <div className={`${style.bgIMG3} ${style.bgIMG2}  position-relative rounded-2 overflow-hidden`}>
              <div className={`${style.layer} position-relative`}>
                <h4 className='text-center text-light pt-3 fw-bold'>تركيب ارضيات تركي</h4>
                <div className='position-absolute bottom-0 start-50 translate-middle-x mb-3'>
                  <Link to={'/wllaDecorations'} className={`btn text-light px-4 py-2 fw-bold ${style.btn}`} style={{ fontSize: '16px', padding: '6px 28px', whiteSpace: 'nowrap' }}>تفاصيل أكثر</Link>
                </div>
              </div>
            </div>
          </div>

          <div className={`col-md-3  mb-4 ${style.cardHover}`}>
            <div className={`${style.bgIMG4} ${style.bgIMG2}  position-relative rounded-2 overflow-hidden`}>
              <div className={`${style.layer} position-relative`}>
                <h4 className='text-center text-light pt-3 fw-bold'>تصنيع وتركيب مظلات</h4>
                <div className='position-absolute bottom-0 start-50 translate-middle-x mb-3'>
                  <Link to={'/Mazlat'} className={`btn text-light px-4 py-2 fw-bold ${style.btn}`} style={{ fontSize: '16px', padding: '6px 28px', whiteSpace: 'nowrap' }}>تفاصيل أكثر</Link>
                </div>
              </div>
            </div>
          </div>

          <div className={`col-md-3  mb-4 ${style.cardHover}`}>
            <div className={`${style.bgIMG5} ${style.bgIMG2}  position-relative rounded-2 overflow-hidden`}>
              <div className={`${style.layer} position-relative`}>
                <h4 className='text-center text-light pt-3 fw-bold'> تصنيع طولات خشب ومعدن</h4>
                <div className='position-absolute bottom-0 start-50 translate-middle-x mb-3'>
                 <Link to={'/Table'} className={`btn text-light px-4 py-2 fw-bold ${style.btn}`} style={{ fontSize: '16px', padding: '6px 28px', whiteSpace: 'nowrap' }}>تفاصيل أكثر</Link>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>
    </>
  )
}

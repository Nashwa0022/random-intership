import { Button } from 'react-bootstrap';
import styles from './styles.module.css';
import ProductCard from './ProductCard';
const SocialPosts = () => {
    const { container } = styles;
  return (
    <div className={`container d-flex flex-column gap-5 align-items-center justify-content-center ${container}`}>
        <div className="d-flex flex-column gap-2 align-items-center">
            <h1 className="text-center">المشاركات الاجتماعية</h1>
            <p className="text-muted text-center">تابع أحدث المشاركات من موردينا.</p>
            <Button variant='success'className='w-75'>عرض المزيد</Button>
        </div>
        {
            Array.from({ length: 3 }).map((_, index) => (
            <div className='d-flex flex-column gap-3' key={index}>
                <ProductCard  />
                </div>
            ))
        }
    </div>
  )
}

export default SocialPosts
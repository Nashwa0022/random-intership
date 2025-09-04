import { FaSearch, FaTimes } from 'react-icons/fa';
import styles from './styles.module.css'; 
export default function SearchToggle({setShowInput, showInput}) {
  const { searchInput } = styles;
  const handleToggle = () => {
    setShowInput((prev) => !prev);
  };

  return (
    <div className="d-flex align-items-center">
      {showInput ? (
        <div className="position-relative">
          <input
            type="text"
            className={`form-control ${searchInput}`}
            placeholder="ابحث هنا..."
          />
          <button
            onClick={handleToggle}
            className="btn btn-sm btn-light position-absolute top-50 end-0 translate-middle-y me-2"
          >
            <FaTimes />
          </button>
        </div>
      ) : (
        <button onClick={handleToggle} className="btn btn-light">
          <FaSearch />
        </button>
      )}
    </div>
  );
}

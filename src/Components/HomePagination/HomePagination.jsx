import { ArrowRight, ArrowLeft } from "lucide-react";
export default function HomePagination({
  page,
  totalPages,
  onNext,
  onPrev,
  onPageChange,
}) {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }
  return (
    <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 mt-4 small">
      {/* Previous Button */}
      <div className="order-1 order-sm-0">
        <button
          onClick={onPrev}
          disabled={page === 1}
          className={`btn btn-link d-flex align-items-center gap-1 p-0 text-secondary text-decoration-none disabled-opacity`}
        >
          <ArrowRight size={16} />
          <span>Previous</span>
        </button>
      </div>

      {/* Page Numbers */}
      <div className="order-2 order-sm-0 d-flex flex-wrap justify-content-center gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`btn btn-sm rounded ${
              p === page
                ? "btn-primary text-white fw-semibold"
                : "btn-outline-secondary"
            }`}
            style={{ width: "2.2rem", height: "2.2rem", padding: 0 }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <div className="order-3 order-sm-0">
        <button
          onClick={onNext}
          disabled={page === totalPages}
          className="btn btn-link d-flex align-items-center gap-1 p-0 text-secondary text-decoration-none disabled-opacity"
        >
          <span>Next</span>
          <ArrowLeft size={16} />

        </button>
      </div>
    </div>
  );
}

import useGetProducts from "../../hooks/useGetProducts";
import HomePagination from "../HomePagination/HomePagination";
import { useState } from "react";
import AllProductsSkeleton from "../../feedback/skeletons/AllProductsSkeleton/AllProductsSkeleton";
import GridList from "../gridList/GridList";
export default function Products() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error } = useGetProducts(page);
  if (isLoading) return <AllProductsSkeleton />;
  if (isError) return <div>Error loading products {error}</div>;
  return (
    <div className="container py-4" dir="rtl">
      <h2 className="text-end mb-4 fw-bold">منتجات مختارة</h2>
      <div className="row">
        <GridList data={data} />
        <HomePagination
          page={page}
          totalPages={4}
          onPrev={() => setPage((p) => (p > 1 ? p - 1 : 1))}
          onNext={() => setPage((p) => (p < 10 ? p + 1 : 10))}
          onPageChange={(p) => setPage(p)}
        />
      </div>
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import {fetchProducts} from "../api/api.js";

const useGetProducts = (page, options = {}) => {
  return useQuery({
    queryKey: ["product", page],
    queryFn: () => fetchProducts(page),
    staleTime: 1000 * 60 * 5,
    ...options,
  });
};

export default useGetProducts;

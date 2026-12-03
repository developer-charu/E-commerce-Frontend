import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../config/axios";

type ProductQueryOptions = {
  limit?: number;
  page?: number;
  categoryId?: string | null;
};

const useGetProduct = ({ limit = 10, page = 1,categoryId }: ProductQueryOptions = {}) => {
  return useQuery({
    queryKey: ["products", { limit, page, categoryId }],
    refetchOnMount: true,
    queryFn: async () => {
      const response = await axiosInstance.get("/products/get-products", {
        params: { limit, page,categoryId },
      });
      return response.data;
    },
  });
};

export { useGetProduct };

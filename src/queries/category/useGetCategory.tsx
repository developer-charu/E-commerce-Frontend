import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../config/axios";

type ProductQueryOptions = {
    type?: string;
};

const useGetCategory = ({type }: ProductQueryOptions = {}) => {
  return useQuery({
    queryKey: ["category", { type }],
    queryFn: async () => {
      const response = await axiosInstance.get("/category", {
        params: { type },
      });
      return response.data;
    },
  });
};

export { useGetCategory };

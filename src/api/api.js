import axios from "axios";

const baseUrl = "http://localhost:5005/products";

export const fetchProducts = async (page) => {
  const response = await axios.get(`${baseUrl}?_page=${page}&_limit=10`);
  return response.data;
};


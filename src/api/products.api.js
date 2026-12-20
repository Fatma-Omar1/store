import api from "./axios";

export const getProducts = () => {
  return api.get("/products");
};
export const getProductById = (id) => {
  return api.get(`/products/${id}`);
};
export const addReview = (id, reviewData) => {
  return api.post(
    `/products/${id}/reviews`,
    reviewData
  );
};
export const searchProducts = (params) => {
  return api.get("/products/search", {
    params,
  });
};

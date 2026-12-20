import api from "./axios";

export const getMyOrders = () => {
  return api.get("/orders/my");
};

export const getOrderById = (id) => {
  return api.get(`/orders/my/${id}`);
};
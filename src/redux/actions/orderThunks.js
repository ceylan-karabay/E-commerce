
import axiosInstance from "../../api/axiosInstance";

export const createOrder = (orderData) => {
  return async () => {
    try {
      const response = await axiosInstance.post(
        "/order",
        orderData
      );

      return response.data;
    } catch (error) {
      console.error(
        "Sipariş oluşturulamadı:",
        error.response?.data || error
      );

      throw error;
    }
  };
};

export const fetchOrders = () => {
  return async () => {
    try {
      const response = await axiosInstance.get("/order");
      return response.data;
    } catch (error) {
      console.error(
        "Siparişler getirilemedi:",
        error.response?.data || error
      );
      throw error;
    }
  };
};

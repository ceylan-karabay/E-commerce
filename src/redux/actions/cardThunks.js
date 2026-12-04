import axiosInstance from "../../api/axiosInstance";
import { setCreditCards } from "./clientActions";

// GET
export const fetchCreditCards = () => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.get("/user/card");

      dispatch(setCreditCards(response.data));

      return response.data;
    } catch (error) {
      console.error("Cards could not be fetched:", error);
      throw error;
    }
  };
};

// POST
export const createCreditCard = (cardData) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post("/user/card", cardData);

      await dispatch(fetchCreditCards());

      return response.data;
    } catch (error) {
      console.error("Card could not be created:", error);
      throw error;
    }
  };
};

// PUT
export const updateCreditCard = (cardData) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.put("/user/card", cardData);

      await dispatch(fetchCreditCards());

      return response.data;
    } catch (error) {
      console.error("Card could not be updated:", error);
      throw error;
    }
  };
};

// DELETE
export const deleteCreditCard = (cardId) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.delete(`/user/card/${cardId}`);

      await dispatch(fetchCreditCards());

      return response.data;
    } catch (error) {
      console.error("Card could not be deleted:", error);
      throw error;
    }
  };
};
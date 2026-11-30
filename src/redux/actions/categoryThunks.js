
import axiosInstance from "../../api/axiosInstance";

export const fetchCategories = () => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.get("/categories");

      dispatch({
        type: "SET_CATEGORIES",
        payload: response.data,
      });
    } catch (error) {
      console.error("Categories could not be fetched:", error);
    }
  };
};

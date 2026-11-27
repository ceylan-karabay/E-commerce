
import axiosInstance from "../../api/axiosInstance";
import { setUser } from "./clientActions";

export const loginUser = (formData, rememberMe) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post("/login", formData);

      const user = response.data;

      dispatch(setUser(user));

      if (rememberMe) {
        localStorage.setItem("token", user.token);
        localStorage.setItem("user", JSON.stringify(user));
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }

      return user;
    } catch (error) {
      throw error;
    }
  };
};


import axiosInstance from "../../api/axiosInstance";
import { setUser } from "./clientActions";

export const loginUser = (formData, rememberMe) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post("/login", formData);
      const user = response.data;

      // Eski oturum bilgilerini temizle
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      // Remember Me seçimine göre sakla
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("token", user.token);
      storage.setItem("user", JSON.stringify(user));

      // Redux state'i güncelle
      dispatch(setUser(user));

      return user;
    } catch (error) {
      throw error;
    }
  };
};

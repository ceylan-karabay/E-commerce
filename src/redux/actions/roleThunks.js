import axiosInstance from "../../api/axiosInstance";
import { setRoles } from "./clientActions";

export const fetchRoles = () => {
  return async (dispatch, getState) => {
    const roles = getState().client.roles;

    if (roles.length > 0) {
      return;
    }

    try {
      const response = await axiosInstance.get("/roles");
      dispatch(setRoles(response.data));
        } catch (error) {
      console.error("Roller alınamadı:", error);
      throw error;
    }
  };
};
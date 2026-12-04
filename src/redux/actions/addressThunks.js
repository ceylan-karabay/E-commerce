
import axiosInstance from "../../api/axiosInstance";
import { setAddressList } from "./clientActions";

// GET - Kullanıcının kayıtlı adreslerini getir
export const fetchAddressList = () => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.get("/user/address");

      dispatch(setAddressList(response.data));
      return response.data;
    } catch (error) {
      console.error("Addresses could not be fetched:", error);
      throw error;
    }
  };
};

// POST - Yeni adres ekle
export const createAddress = (addressData) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post(
        "/user/address",
        addressData
      );

      await dispatch(fetchAddressList());
      return response.data;
    } catch (error) {
      console.error("Address could not be created:", error);
      throw error;
    }
  };
};

// PUT - Adresi güncelle
export const updateAddress = (addressData) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.put(
        "/user/address",
        addressData
      );

      await dispatch(fetchAddressList());
      return response.data;
    } catch (error) {
      console.error("Address could not be updated:", error);
      throw error;
    }
  };
};

// DELETE - Adresi sil
export const deleteAddress = (addressId) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.delete(
        `/user/address/${addressId}`
      );

      await dispatch(fetchAddressList());
      return response.data;
    } catch (error) {
      console.error("Address could not be deleted:", error);
      throw error;
    }
  };
};

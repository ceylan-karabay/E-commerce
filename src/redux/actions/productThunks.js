
import axiosInstance from "../../api/axiosInstance";
import {
  setProductList,
  setTotal,
  setFetchState,
  setProductDetail,
  setProductDetailFetchState,
} from "./productActions";

export const fetchProducts = (params = {}) => {
  return async (dispatch) => {
    dispatch(setFetchState("FETCHING"));

    try {
      const response = await axiosInstance.get("/products", {
        params,
      });

      dispatch(setProductList(response.data.products));
      dispatch(setTotal(response.data.total));
      dispatch(setFetchState("FETCHED"));
    } catch (error) {
      console.error("Products could not be fetched:", error);
      dispatch(setFetchState("FAILED"));
    }
  };
};

export const fetchProductDetail = (productId) => {
  return async (dispatch) => {
    dispatch(setProductDetailFetchState("FETCHING"));

    try {
      const response = await axiosInstance.get(
        `/products/${productId}`
      );

      dispatch(setProductDetail(response.data));
      dispatch(setProductDetailFetchState("FETCHED"));
    } catch (error) {
      console.error("Product detail could not be fetched:", error);
      dispatch(setProductDetailFetchState("FAILED"));
    }
  };
};

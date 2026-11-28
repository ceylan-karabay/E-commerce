
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axiosInstance from "../api/axiosInstance";
import { setUser, clearUser } from "../redux/actions/clientActions";

function AutoLogin({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        axiosInstance.defaults.headers.common["Authorization"] = token;

        const response = await axiosInstance.get("/verify");

        const user = response.data;

        dispatch(setUser(user));

        if (user.token) {
          localStorage.setItem("token", user.token);
          axiosInstance.defaults.headers.common["Authorization"] =
            user.token;
        }
      } catch (error) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            delete axiosInstance.defaults.headers.common["Authorization"];

            dispatch(clearUser());
            }
    };

    verifyToken();
  }, [dispatch]);

  return children;
}

export default AutoLogin;

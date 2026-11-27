

import { useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { loginUser } from "../redux/actions/loginThunks";

function LoginPage() {
  const history = useHistory();
  const location = useLocation();
  const dispatch = useDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    const { rememberMe, ...formData } = data;

    try {
      await dispatch(loginUser(formData, rememberMe));

      toast.success("Login successful!");

      const previousPage = location.state?.from || "/";

      history.push(previousPage);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Login failed. Please check your email and password.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-[600px] w-full items-center justify-center bg-[#FAFAFA] px-5 py-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-[450px] flex-col gap-5 rounded-[12px] bg-white p-8 shadow-md"
      >
        <h1 className="text-center text-[28px] font-bold text-[#252B42]">
          Login
        </h1>

        {/* EMAIL */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#252B42]">Email</label>

          <input
            type="email"
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
            placeholder="Your email"
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
          />

          {errors.email && (
            <p className="text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#252B42]">Password</label>

          <input
            type="password"
            {...register("password")}
            placeholder="Your password"
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
          />
        </div>

        {/* REMEMBER ME */}
        <label className="flex items-center gap-2 text-sm text-[#737373]">
          <input
            type="checkbox"
            {...register("rememberMe")}
            className="h-4 w-4 accent-[#23A6F0]"
          />
          Remember Me
        </label>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-[50px] items-center justify-center rounded-[5px] bg-[#23A6F0] font-bold text-white disabled:opacity-60"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-[#737373]">
          Don't have an account?{" "}
          <Link to="/signup" className="font-bold text-[#23A6F0]">
            Sign Up
          </Link>
        </p>
      </form>
    </main>
  );
}

export default LoginPage;

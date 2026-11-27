
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { fetchRoles } from "../redux/actions/roleThunks";

function SignUpPage() {
  const history = useHistory();

const dispatch = useDispatch();

const roles = useSelector((state) => state.client.roles);

const [loadingRoles, setLoadingRoles] = useState(roles.length === 0);
const [isSubmitting, setIsSubmitting] = useState(false);
const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      role_id: "3",
    },
  });

  const selectedRole = watch("role_id");
  const password = watch("password");

  const isStore = roles.find(
    (role) => String(role.id) === String(selectedRole)
  )?.code === "store";

 useEffect(() => {
  let isMounted = true;

  dispatch(fetchRoles())
    .catch(() => {
      if (isMounted) {
        setApiError("Roller yüklenemedi. Lütfen sayfayı yenileyin.");
      }
    })
    .finally(() => {
      if (isMounted) {
        setLoadingRoles(false);
      }
    });

  return () => {
    isMounted = false;
  };
}, [dispatch]);

  const validateTurkishPhone = (value) => {
    const phone = value.replace(/[\s()-]/g, "");
    return /^(05\d{9}|\+905\d{9}|905\d{9})$/.test(phone)
      || "Geçerli bir Türkiye telefon numarası giriniz.";
  };

  const validateIban = (value) => {
    const iban = value.replace(/\s/g, "").toUpperCase();

    if (!/^TR\d{24}$/.test(iban)) {
      return "Geçerli bir Türkiye IBAN numarası giriniz.";
    }

    const rearranged = iban.slice(4) + iban.slice(0, 4);
    const numericIban = rearranged.replace(/[A-Z]/g, (char) =>
      String(char.charCodeAt(0) - 55)
    );

    let remainder = 0;

    for (const digit of numericIban) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }

    return remainder === 1 || "IBAN numarası geçerli değil.";
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setApiError("");

    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
      role_id: Number(data.role_id),
    };

    if (isStore) {
      payload.store = {
        name: data.storeName,
        phone: data.storePhone.replace(/[\s()-]/g, ""),
        tax_no: data.taxNo,
        bank_account: data.bankAccount.replace(/\s/g, "").toUpperCase(),
      };
    }

    try {
      await axiosInstance.post("/signup", payload);

      toast.warning(
        "You need to click link in email to activate your account!"
      );

      history.push("/");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin.";

      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#FAFAFA] px-5 py-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-[450px] flex-col gap-5 rounded-[12px] bg-white p-8 shadow-md"
      >
        <h1 className="text-center text-[28px] font-bold text-[#252B42]">
          Create Account
        </h1>

        {/* NAME */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#252B42]">Name</label>
          <input
            {...register("name", {
              required: "Name is required.",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters.",
              },
            })}
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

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
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
            placeholder="Your email"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#252B42]">Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required.",
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                message:
                  "Password must have 8 characters, uppercase, lowercase, number and special character.",
              },
            })}
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
            placeholder="Your password"
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#252B42]">
            Confirm Password
          </label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm your password.",
              validate: (value) =>
                value === password || "Passwords do not match.",
            })}
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
            placeholder="Confirm your password"
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* ROLE */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#252B42]">Role</label>
          <select
            {...register("role_id", { required: true })}
            disabled={loadingRoles}
            className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
          >
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        {/* STORE FIELDS */}
        {isStore && (
          <>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-[#252B42]">
                Store Name
              </label>
              <input
                {...register("storeName", {
                  required: "Store name is required.",
                  minLength: {
                    value: 3,
                    message: "Store name must be at least 3 characters.",
                  },
                })}
                className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
                placeholder="Store name"
              />
              {errors.storeName && (
                <p className="text-sm text-red-500">
                  {errors.storeName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-[#252B42]">
                Store Phone
              </label>
              <input
                {...register("storePhone", {
                  required: "Store phone is required.",
                  validate: validateTurkishPhone,
                })}
                className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
                placeholder="05XXXXXXXXX"
              />
              {errors.storePhone && (
                <p className="text-sm text-red-500">
                  {errors.storePhone.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-[#252B42]">Tax Number</label>
              <input
                {...register("taxNo", {
                  required: "Tax number is required.",
                  pattern: {
                    value: /^T\d{4}V\d{6}$/,
                    message: "Format must be TXXXXVXXXXXX.",
                  },
                })}
                className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
                placeholder="T1234V123456"
              />
              {errors.taxNo && (
                <p className="text-sm text-red-500">{errors.taxNo.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-[#252B42]">
                Bank Account (IBAN)
              </label>
              <input
                {...register("bankAccount", {
                  required: "IBAN is required.",
                  validate: validateIban,
                })}
                className="h-[45px] rounded-[5px] border border-[#BDBDBD] px-3 outline-none"
                placeholder="TR..."
              />
              {errors.bankAccount && (
                <p className="text-sm text-red-500">
                  {errors.bankAccount.message}
                </p>
              )}
            </div>
          </>
        )}

        {/* API ERROR */}
        {apiError && (
          <p className="text-center text-sm text-red-500">{apiError}</p>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={isSubmitting || loadingRoles}
          className="flex h-[50px] items-center justify-center rounded-[5px] bg-[#23A6F0] font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            "Sign Up"
          )}
        </button>
      </form>
    </main>
  );
}

export default SignUpPage;

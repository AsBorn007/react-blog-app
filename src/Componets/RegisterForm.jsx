
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const registerSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Minimum 6 characters required"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const RegisterForm = () => {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setMessage("");
    setSuccess(false);

    try {
      await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      setSuccess(true);
      setMessage("Account created successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const inputClass = (error) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#080808] outline-none transition-all placeholder:text-[#9993A9]
    ${
      error
        ? "border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 focus:border-[#4B2EEA] focus:ring-2 focus:ring-[#4B2EEA]/10"
    }`;

  return (
    <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-[#080808]">
            Create Account
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#77718F]">
            Welcome! Create your account to get started.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9">

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email */}
            <div>
              <label htmlFor="forEmail" className="mb-2 block text-sm font-medium text-[#080808] text-start">
                Email Address
              </label>

              <input
                {...register("email")}
                id="forEmail"
                type="email"
                placeholder="Enter your email"
                className={inputClass(errors.email)}
              />

              {errors.email && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="forPassword" className="mb-2 block text-sm font-medium text-[#080808] text-start">
                Password
              </label>

              <input
                {...register("password")}
                id="forPassword"
                type="password"
                placeholder="Enter your password"
                className={inputClass(errors.password)}
              />

              {errors.password && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
              <p className="mt-2 text-xs text-[#9993A9]">
                Minimum 6 characters required.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="forConfirmPassword" className="mb-2 block text-sm font-medium text-[#080808] text-start">
                Confirm Password
              </label>

              <input
                {...register("confirmPassword")}
                id="forConfirmPassword"
                type="password"
                placeholder="Confirm your password"
                className={inputClass(errors.confirmPassword)}
              />

              {errors.confirmPassword && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#4B2EEA] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#4B2EEA]/20 transition-all hover:bg-[#3820C9] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          {/* Response */}
          {message && (
            <div className={`mt-5 rounded-lg p-3 text-sm ${
              success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}>
              {message}
            </div>
          )}

          {/* Login */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-[#77718F]">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-semibold text-[#4B2EEA] hover:text-[#3820C9]"
              >
                Login
              </a>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-[#9993A9]">
          Secure registration powered by Firebase.
        </p>

      </div>
    </div>
  );
};

export default RegisterForm;

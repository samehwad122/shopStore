import React from "react";
import { useForm } from "react-hook-form";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Register({ onClose, switchToLogin }) {
  const { register: registerUser } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [authError, setAuthError] = useState("");

  const onSubmit = (data) => {
    setAuthError("");
    const result = registerUser(data);
    if (result.success) {
      onClose();
    } else {
      setAuthError(result.error);
    }
  };

  return (
    <div className="p-3">
      <h4 className="mb-3">Register</h4>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2">
          <input
            {...register("name", {
              required: "Name is required",
            })}
            type="text"
            placeholder="Name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            onChange={() => setAuthError("")}
          />
          {errors.name && (
            <div className="invalid-feedback">{errors.name.message}</div>
          )}
        </div>
        <div className="mb-2">
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
            type="email"
            placeholder="Email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            onChange={() => setAuthError("")}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email.message}</div>
          )}
        </div>
        <div className="mb-2">
          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            type="password"
            placeholder="Password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            onChange={() => setAuthError("")}
          />
          {errors.password && (
            <div className="invalid-feedback">{errors.password.message}</div>
          )}
        </div>
        {authError && (
          <div className="alert alert-danger py-2 mb-2" role="alert">
            {authError}
          </div>
        )}
        <button type="submit" className="btn btn-success w-100">
          Register
        </button>
      </form>
      <p className="mt-2 text-center">
        Already have an account?{" "}
        <button
          type="button"
          className="btn btn-link p-0"
          onClick={switchToLogin}
        >
          Login
        </button>
      </p>
    </div>
  );
}

export default Register;

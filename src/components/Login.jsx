import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { loginUser, clearAuthError } from "../store/slices/authSlice";
import { useEffect } from "react";

function Login({ onClose, switchToRegister }) {
  const dispatch = useDispatch();
  const { error } = useSelector((state) => state.auth);
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const onSubmit = (data) => {
    dispatch(loginUser(data));
  };

  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (user) {
      onClose();
    }
  }, [user, onClose]);

  return (
    <div className="p-3">
      <h4 className="text-xl font-semibold mb-3">Login</h4>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("email", { required: true })}
          type="email"
          placeholder="Email"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          {...register("password", { required: true })}
          type="password"
          placeholder="Password"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium"
        >
          Login
        </button>
      </form>
      <p className="mt-2 text-center text-sm">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          className="text-blue-600 hover:underline"
          onClick={switchToRegister}
        >
          Register
        </button>
      </p>
    </div>
  );
}

export default Login;

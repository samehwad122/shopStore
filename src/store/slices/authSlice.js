import { createSlice } from "@reduxjs/toolkit";

const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: loadFromStorage("user", null),
    users: loadFromStorage("users", []),
    error: null,
  },
  reducers: {
    registerUser: (state, action) => {
      const data = action.payload;
      const exists = state.users.find((u) => u.email === data.email);
      if (exists) {
        state.error = "Email already exists";
        return;
      }
      const newUser = { ...data, id: Date.now().toString() };
      state.users.push(newUser);
      state.user = newUser;
      state.error = null;
      localStorage.setItem("users", JSON.stringify(state.users));
      localStorage.setItem("user", JSON.stringify(newUser));
    },
    loginUser: (state, action) => {
      const data = action.payload;
      const exists = state.users.find(
        (u) => u.email === data.email && u.password === data.password
      );
      if (exists) {
        state.user = exists;
        state.error = null;
        localStorage.setItem("user", JSON.stringify(exists));
      } else {
        state.error = "Email or password is incorrect";
      }
    },
    logoutUser: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem("user");
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser, clearAuthError } =
  authSlice.actions;

export default authSlice.reducer;

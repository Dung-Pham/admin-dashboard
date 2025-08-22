import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    userName: "",
    email: "",
    isAuthenticated: false,
    role: "", // Optional: can be used to manage user roles
  },
  reducers: {
    login: (state, action) => {
      state.userName = action.payload.userName || "";
      state.email = action.payload.email || "";
      state.role = action.payload.role || "";
      console.log("User logged in:", action.payload);

      if (action.payload) state.isAuthenticated = true;
    },
    logout: (state) => {
      state.userName = "";
      state.email = "";
      state.role = "";
      state.isAuthenticated = false;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    }
  },
});

export const { login, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
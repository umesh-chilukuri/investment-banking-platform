import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthState, LoginRequest } from "./authTypes";
import { loginAPI, getUserProfileAPI } from "./authAPI";

const initialState: AuthState = {
  token: null,
  username: null,
  role: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async (request: LoginRequest, thunkAPI) => {
    try {
      return await loginAPI(request);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);

export const fetchUserProfile = createAsyncThunk(
  "auth/fetchProfile",
  async (_, thunkAPI) => {
    try {
      return await getUserProfileAPI();
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch profile"
      );
    }
  }
);









const authSlice = createSlice({
  name: "auth",//this name is not mandatory to be same as in the store  we use this for the accessing the actions,and we use the store auth for the accessing state
  initialState,
  reducers: {
    //here one imp thing to be noted is logout(state) is a new syntax where it has only reducer logic ,then we may have doubt where is the action that is automatically done by the  rtk

    logout(state) {
      state.token = null;
      state.username = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
    restoreSession(state, action) {
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.role = action.payload.role;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.username = action.payload.username;
        state.role = action.payload.role;

        localStorage.setItem("token", action.payload.token);
      })
      .addCase(login.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.username = action.payload.username;
        state.role = action.payload.role;
        state.isAuthenticated = true;
      })
      .addCase(fetchUserProfile.rejected, (state) => {
        // If profile fetch fails, user might not be authenticated
        state.isAuthenticated = false;
        state.token = null;
        state.username = null;
        state.role = null;
        localStorage.removeItem("token");
      });
  },
});

export const { logout, restoreSession } = authSlice.actions;
export default authSlice.reducer;
/*
this is what we get when we done   export defualt authslic.reducer
function authReducer(state = initialState, action) {
  switch (action.type) {
    case "auth/logout":
      return { ...state, token: null, isAuthenticated: false };

    case "auth/restoreSession":
      return { ...state, ...action.payload, isAuthenticated: true };

    case "auth/login/pending":
      return { ...state, loading: true };

    case "auth/login/fulfilled":
      return { ...state, ...action.payload, isAuthenticated: true };

    case "auth/login/rejected":
      return { ...state, error: action.payload };

    default:
      return state;
  }
}
*/
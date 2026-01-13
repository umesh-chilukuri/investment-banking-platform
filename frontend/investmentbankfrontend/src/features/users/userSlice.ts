import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { User, CreateUserRequest } from "./userTypes";
import { createUserAPI, fetchUsersAPI, updateUserStatusAPI } from "./userAPI";

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  successMessage: string | null;
}

const initialState: UserState = {
  users: [],
  loading: false,
  error: null,successMessage: null,
};

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (_, thunkAPI) => {
    try {
      return await fetchUsersAPI();
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to load users"
      );
    }
  }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (request: CreateUserRequest, thunkAPI) => {
    try {
      const user = await createUserAPI(request);
      return user;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create user"
      );
    }
  }
);

export const updateUserStatus = createAsyncThunk(
  "users/updateStatus",
  async (
    { userId, active }: { userId: string; active: boolean },
    thunkAPI
  ) => {
    try {
      return await updateUserStatusAPI(userId, active);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update user status"
      );
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ================= FETCH USERS =================
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= CREATE USER =================
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
        state.successMessage = "User created successfully";
      })
      .addCase(createUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
        state.successMessage = null;
      })

      // ================= UPDATE USER STATUS =================
      .addCase(updateUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex(
          (u) => u.id === action.payload.id
        );
        if (index !== -1) {
          state.users[index] = action.payload;
        }
        state.successMessage = `User ${action.payload.active ? "activated" : "deactivated"} successfully`;
      })
      .addCase(updateUserStatus.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;

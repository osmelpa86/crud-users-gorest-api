import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createUser,
  deleteuser,
  getUserById,
  getUsers,
  updateUser,
} from "./usersApi.ts";
import type { UserRequest } from "./models/UserRequest.ts";
import type { UserResponse } from "./models/UserResponse.ts";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  return await getUsers();
});

export const fetchUserDetails = createAsyncThunk(
  "users/fetchUserDetails",
  async (id: number) => {
    return await getUserById(id);
  },
);

export const addUser = createAsyncThunk(
  "users/addUser",
  async (user: UserRequest) => {
    return await createUser(user);
  },
);

export const editUser = createAsyncThunk(
  "users/editUser",
  async ({ id, user }: { id: number; user: UserRequest }) => {
    return await updateUser({ id, user });
  },
);

export const removeUser = createAsyncThunk(
  "users/removeUser",
  async (id: number) => {
    return await deleteuser(id);
  },
);

interface UsersState {
  users: UserResponse[];
  selectedUser: UserResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  selectedUser: null,
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      //Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      })
      //Fetch User Details
      .addCase(fetchUserDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
      })
      .addCase(fetchUserDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      })
      //Create User
      .addCase(addUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.unshift(action.payload);
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      })
      //Update User
      .addCase(editUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user,
        );
        state.selectedUser = action.payload;
      })
      .addCase(editUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      })
      //Delete User
      .addCase(removeUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((user) => user.id !== action.payload);
      })
      .addCase(removeUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      });
  },
});
export const { clearSelectedUser, clearError } = usersSlice.actions;
export default usersSlice.reducer;

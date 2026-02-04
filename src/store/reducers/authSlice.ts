import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authApi, LoginInput, RegisterInput } from '../../services/api/auth.api';
import  { User } from '../../services/api/types';
import toast from 'react-hot-toast';
import type { RootState } from '../store';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  isInitialized: false,
};

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: LoginInput, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      return response.data.data.user;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string }; status?: number }; message?: string; code?: string };
      return rejectWithValue({
        message: err.response?.data?.message || err.message || 'Login failed',
        status: err.response?.status,
        code: err.code
      });
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (data: RegisterInput, { rejectWithValue }) => {
    try {
      const response = await authApi.register(data);
      return response.data.data.user;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string }; status?: number }; message?: string; code?: string };
      return rejectWithValue({
        message: err.response?.data?.message || err.message || 'Registration failed',
        status: err.response?.status,
        code: err.code
      });
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string }; status?: number }; message?: string; code?: string };
      return rejectWithValue({
        message: err.response?.data?.message || err.message || 'Logout failed',
        status: err.response?.status,
        code: err.code
      });
    }
  }
);

export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.getCurrentUser();
      console.log('📦 getCurrentUser API Response:', response.data);
      // Backend returns: { success: true, data: { user: User }, message: "..." }
      return response.data.data.user || response.data.data;
    } catch (error: unknown) {
      console.log('❌ getCurrentUser API Error:', error);
      const err = error as { response?: { data?: { message?: string }; status?: number }; message?: string; code?: string };
      return rejectWithValue({
        message: err.response?.data?.message || err.message || 'Failed to get user',
        status: err.response?.status,
        code: err.code
      });
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
        state.isInitialized = true;
        toast.success('Logged in successfully');
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as { message?: string })?.message || 'Login failed';
      })
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
        state.isInitialized = true;
        toast.success('Account created successfully');
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as { message?: string })?.message || 'Registration failed';
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
        state.isInitialized = true;
        toast.success('Logged out successfully');
      })
      .addCase(getCurrentUser.pending, (state) => {
        // Don't set loading on initial auth check to avoid UI flicker
        if (!state.isInitialized) {
          state.isLoading = true;
        }
        state.error = null;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(getCurrentUser.rejected, (state) => {
        state.isLoading = false;
        // Only clear user if we were previously authenticated
        // This prevents clearing on initial page load
        if (state.isAuthenticated) {
          state.user = null;
          state.isAuthenticated = false;
        }
        state.isInitialized = true;
      });
  },
});

export const { clearError, setUser } = authSlice.actions;

export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthInitialized = (state: RootState) => state.auth.isInitialized;

export default authSlice.reducer;

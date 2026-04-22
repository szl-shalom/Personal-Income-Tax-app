import { create } from 'zustand';

export interface User {
  id: number;
  username: string;
  phone: string;
  id_card: string;
  real_name: string;
  avatar: string | null;
  email: string | null;
  status: number;
  last_login_at: string | null;
  last_login_ip: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  setAuth: (payload: {
    user: User;
    accessToken: string;
    refreshToken: string;
  }) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,
  accessToken: null,
  refreshToken: null,
  setAuth: ({ user, accessToken, refreshToken }) =>
    set({
      isLoggedIn: true,
      user,
      accessToken,
      refreshToken,
    }),
  clearAuth: () =>
    set({
      isLoggedIn: false,
      user: null,
      accessToken: null,
      refreshToken: null,
    }),
}));

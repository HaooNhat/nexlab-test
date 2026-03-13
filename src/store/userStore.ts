import { create } from "zustand";
import { mockUser } from "../mock/user";

export type Status = "sale" | "buy";

export interface User {
  id: string;
  name: string;
  avatar: string;
  status?: Status;
}

type UserStore = {
  user: User | null;

  setUser: (user: User) => void;
  setUserName: (name: string) => void;
  setUserAvatar: (url: string) => void;
  setUserStatus: (status: Status) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: mockUser,
  setUser: (user) => set({ user: user }),
  setUserName: (name) =>
    set((state) => (state.user ? { user: { ...state.user, name } } : state)),

  setUserAvatar: (url) =>
    set((state) =>
      state.user ? { user: { ...state.user, avatar: url } } : state,
    ),

  setUserStatus: (status) =>
    set((state) => (state.user ? { user: { ...state.user, status } } : state)),
}));

import { create } from "zustand";
import type { Posts } from "@/types/Post";
import type { Users } from "@/types/User";

interface StoreState {
  usersList: Users[];
  postsList: Posts[];
  setUsers: (users: Users[]) => void;
  setPosts: (posts: Posts[]) => void;
}

export const useUserStore= create<StoreState>((set) => 
    ({
  usersList: [],
  postsList: [],
  setUsers: (users) => set({usersList: users}),
  setPosts: (posts) => set({postsList: posts}),
}));

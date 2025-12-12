import { create } from "zustand";

type State = {
  accessToken: string | null;
  refreshToken: string | null;
  setTokens: (a: string, r: string) => void;
  clear: () => void;
};

const useAuth = create<State>(set => ({
  accessToken: null,
  refreshToken: null,
  setTokens: (a, r) => set({ accessToken: a, refreshToken: r }),
  clear: () => set({ accessToken: null, refreshToken: null })
}));

export default useAuth;

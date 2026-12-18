import { create } from 'zustand'

interface UIStore {
  isLoginOpen: boolean;
  isRegisterOpen: boolean;
  loginOpen: () => void;
  loginClose: () => void;
  registerOpen: () => void;
  registerClose: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isLoginOpen: false,
  isRegisterOpen: false,
  loginOpen: () => set({ isLoginOpen: true, isRegisterOpen: false }),
  loginClose: () => set({ isLoginOpen: false }),
  registerOpen: () => set({ isLoginOpen: false, isRegisterOpen: true }),
  registerClose: () => set({isRegisterOpen: false}),
}))

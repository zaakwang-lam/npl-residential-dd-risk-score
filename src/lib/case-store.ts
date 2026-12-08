import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Answer } from "@/lib/score";

export type CaseFile = {
  id: string;
  name: string;
  address: string;
  createdAt: number;
  updatedAt: number;
  answers: Record<string, Answer>;
};

type CaseState = {
  cases: CaseFile[];
  activeId: string | null;
  hydrated: boolean;
  markHydrated: () => void;
  startCase: (name: string, address: string) => string;
  setActive: (id: string) => void;
  setAnswer: (itemId: string, answer: Answer) => void;
  removeCase: (id: string) => void;
  clearAll: () => void;
};

export const useCaseStore = create<CaseState>()(
  persist(
    (set) => ({
      cases: [],
      activeId: null,
      hydrated: false,
      markHydrated: () => set({ hydrated: true }),
      startCase: (name, address) => {
        const id = crypto.randomUUID();
        const now = Date.now();
        const file: CaseFile = {
          id,
          name: name.trim() || "未命名项目",
          address: address.trim(),
          createdAt: now,
          updatedAt: now,
          answers: {},
        };
        set((state) => ({
          cases: [file, ...state.cases].slice(0, 20),
          activeId: id,
        }));
        return id;
      },
      setActive: (id) => set({ activeId: id }),
      setAnswer: (itemId, answer) =>
        set((state) => ({
          cases: state.cases.map((file) => {
            if (file.id !== state.activeId) return file;
            const next = { ...file.answers };
            if (next[itemId] === answer) delete next[itemId];
            else next[itemId] = answer;
            return { ...file, answers: next, updatedAt: Date.now() };
          }),
        })),
      removeCase: (id) =>
        set((state) => ({
          cases: state.cases.filter((file) => file.id !== id),
          activeId: state.activeId === id ? null : state.activeId,
        })),
      clearAll: () => set({ cases: [], activeId: null }),
    }),
    {
      name: "yajian-cases-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ cases: state.cases, activeId: state.activeId }),
      onRehydrateStorage: () => () => {
        useCaseStore.getState().markHydrated();
      },
    },
  ),
);

export function useActiveCase() {
  return useCaseStore((state) => state.cases.find((file) => file.id === state.activeId) ?? null);
}

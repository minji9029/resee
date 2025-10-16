import { create } from 'zustand';

export type Recipe = {
  id: string;
  image?: string;
  name: string;
  category?: string;
  cup_size?: string;
  iced?: boolean;
  ingredients: string;
  steps: string;
  tools?: string;
  tips?: string;
  updated_at?: string;
};

type State = {
  recipes: Recipe[];
  load: (fallback: Recipe[]) => void;
  create: (r: Omit<Recipe, 'id' | 'updated_at'>) => string;
  update: (r: Recipe) => void;
  remove: (id: string) => void;
  get: (id: string) => Recipe | undefined;
};

const KEY = 'recipe-mockapp:recipes';
const now = () => new Date().toISOString();

export const useRecipeStore = create<State>((set, get) => ({
  recipes: [],
  // 최초 진입 시: localStorage → 없으면 fallback(목데이터)
  load: (fallback) => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(KEY) : null;
      set({ recipes: raw ? JSON.parse(raw) : fallback });
    } catch {
      set({ recipes: fallback });
    }
  },
  create: (r) => {
    const id = crypto.randomUUID();
    const next = [...get().recipes, { ...r, id, updated_at: now() }];
    set({ recipes: next });
    if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(next));
    return id;
  },
  update: (r) => {
    const next = get().recipes.map((x) => (x.id === r.id ? { ...r, updated_at: now() } : x));
    set({ recipes: next });
    if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(next));
  },
  remove: (id) => {
    const next = get().recipes.filter((x) => x.id !== id);
    set({ recipes: next });
    if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(next));
  },
  get: (id) => get().recipes.find((x) => x.id === id),
}));

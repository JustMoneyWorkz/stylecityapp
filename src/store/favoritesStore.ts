import { create } from 'zustand';

interface FavoritesState {
  favoriteIds: Set<number>;
  toggle: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: new Set([1, 6, 9, 15, 17, 21]),

  toggle: (id) =>
    set((state) => {
      const next = new Set(state.favoriteIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return { favoriteIds: next };
    }),

  isFavorite: (id) => get().favoriteIds.has(id),
}));

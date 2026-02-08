import { create } from 'zustand';
import type { Tab, OverlayScreen, Filters } from '../types';

interface AppState {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;

  overlayStack: OverlayScreen[];
  pushOverlay: (screen: OverlayScreen) => void;
  popOverlay: () => void;
  clearOverlays: () => void;

  currentCategory: string | null;
  setCurrentCategory: (cat: string | null) => void;

  searchOpen: boolean;
  searchQuery: string;
  toggleSearch: () => void;
  setSearchQuery: (q: string) => void;

  filterOpen: boolean;
  setFilterOpen: (open: boolean) => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
  resetFilters: () => void;
}

const defaultFilters: Filters = {
  materials: [],
  sizes: [],
  colors: [],
  priceMin: null,
  priceMax: null,
};

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'catalog',
  setActiveTab: (tab) =>
    set({ activeTab: tab, overlayStack: [], currentCategory: null, searchOpen: false, searchQuery: '' }),

  overlayStack: [],
  pushOverlay: (screen) =>
    set((s) => ({ overlayStack: [...s.overlayStack, screen] })),
  popOverlay: () =>
    set((s) => ({ overlayStack: s.overlayStack.slice(0, -1) })),
  clearOverlays: () => set({ overlayStack: [] }),

  currentCategory: null,
  setCurrentCategory: (cat) => set({ currentCategory: cat }),

  searchOpen: false,
  searchQuery: '',
  toggleSearch: () =>
    set((s) => ({
      searchOpen: !s.searchOpen,
      searchQuery: s.searchOpen ? '' : s.searchQuery,
    })),
  setSearchQuery: (q) => set({ searchQuery: q }),

  filterOpen: false,
  setFilterOpen: (open) => set({ filterOpen: open }),
  filters: { ...defaultFilters },
  setFilters: (f) => set({ filters: f }),
  resetFilters: () => set({ filters: { ...defaultFilters } }),
}));

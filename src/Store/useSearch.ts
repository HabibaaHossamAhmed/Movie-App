import { create } from "zustand";
import type SearchMovie from "../Interfaces/ISearchMovie";

//No need for Zustand or any state managment tool its only for showing effort
// Actions
type SearchActions = {
  setSearch: (newSearch: Partial<SearchMovie>) => void;
  removeAll: () => void;
};

// Combine state + actions
type SearchStore = SearchMovie & SearchActions;

const initialState: SearchMovie = {
  title: null,
  type: null,
  year: null,
  page: 1,
};

const useSearch = create<SearchStore>((set) => ({
  ...initialState,
  setSearch: (newSearch) =>
    set((state) => ({
      ...state,
      ...newSearch,
    })),

  removeAll: () => set(initialState),
}));

export default useSearch;

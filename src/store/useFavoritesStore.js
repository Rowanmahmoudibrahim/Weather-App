import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],

      addFavorite: (city) =>
        set((state) => {
          const exists = state.favorites.some((fav) => fav.name === city.name)
          if (exists) return state
          return { favorites: [...state.favorites, city] }
        }),

      removeFavorite: (name) =>
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav.name !== name),
        })),
    }),
    { name: 'favorites-storage' }
  )
)
import { createPersistedStatePlugin } from 'pinia-plugin-persistedstate-2'
import localforage from 'localforage'
import type { Pinia } from 'pinia'

export default defineNuxtPlugin((nuxtApp) => {
  const pinia = nuxtApp.$pinia as Pinia

  pinia.use(
    createPersistedStatePlugin({
      storage: {
        getItem: async (key: string) => {
          return (await localforage.getItem<string>(key)) ?? null
        },
        setItem: async (key: string, value: string) => {
          await localforage.setItem(key, value)
        },
        removeItem: async (key: string) => {
          await localforage.removeItem(key)
        },
      },
    })
  )
})

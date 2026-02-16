import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    isLoading: true,
    loadingCount: 0,
  }),
  actions: {
    startLoading() {
      this.loadingCount++
      this.isLoading = true
    },
    stopLoading() {
      this.loadingCount--
      if (this.loadingCount <= 0) {
        this.loadingCount = 0
        this.isLoading = false
      }
    },
  },
})

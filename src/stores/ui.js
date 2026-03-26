import { defineStore } from 'pinia'

export const useUIStore = defineStore('ui', {
  state: () => ({
    bannerCurrentIndex: 0
  }),
  actions: {
    setBannerIndex(index) {
      this.bannerCurrentIndex = index
    },
    nextBanner(slidesLength) {
      this.bannerCurrentIndex = (this.bannerCurrentIndex + 1) % slidesLength
    },
    prevBanner(slidesLength) {
      this.bannerCurrentIndex = (this.bannerCurrentIndex - 1 + slidesLength) % slidesLength
    }
  }
})
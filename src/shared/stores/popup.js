import { defineStore } from 'pinia'

export const usePopupStore = defineStore('popup', {
  state: () => ({
    currentPopupName: null,
    secondaryPopupName: null,
    currentPopupProps: {},
    secondaryPopupProps: {},
  }),
  getters: {
    isPopupVisible: (state) => !!state.currentPopupName || !!state.secondaryPopupName,
  },
  actions: {
    showPopup(name, props = {}) {
      // console.log('Showing popup:', name, props)
      this.currentPopupName = name
      this.currentPopupProps = props
      this.lockScroll()
    },
    showSecondaryPopup(name, props = {}) {
      this.secondaryPopupName = name
      this.secondaryPopupProps = props
      this.lockScroll()
    },
    hidePopup() {
      // console.log('Hiding popup')
      // console.trace('hidePopup called')
      this.currentPopupName = null
      this.currentPopupProps = {}
      this.secondaryPopupName = null
      this.secondaryPopupProps = {}
      this.unlockScroll()
    },
    hideSecondaryPopup() {
      this.secondaryPopupName = null
      this.secondaryPopupProps = {}
      if (!this.currentPopupName) this.unlockScroll()
    },
    lockScroll() {
      // console.warn('lock')
      document.body.style.overflow = 'hidden'
      // const app = document.querySelector('.page-app')
      // app.style.overflow = 'hidden'
    },

    unlockScroll() {
      document.body.style.overflow = ''
    },
  },
})

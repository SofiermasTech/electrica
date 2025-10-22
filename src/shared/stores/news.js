import { defineStore } from 'pinia'
import newsData from '@/assets/data/news.json'
import api from '@/api'

export const useNewsStore = defineStore('news', {
  state: () => ({
    news: [],
    filter: 'all',
    newsMock: [],
  }),
  actions: {
    async loadNews() {
      this.isLoading = true
      try {
        const response = await api.get('api/news')
        this.news = Array.isArray(response.data) ? response.data : []
        // console.log(response.data)
        if (this.news.length === 0) {
          console.warn('Server returned empty products')
        }
        this.newsMock = newsData
        // console.log(this.newsMock)
      } catch (error) {
        console.error('Ошибка загрузки новостей:', error)
      } finally {
        this.isLoading = false
      }
    },
    setFilter(filter) {
      this.filter = filter
    },
  },
  getters: {
    getNews(state) {
      if (state.filter === 'all') {
        const sixMonthsAgo = new Date()
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
        const filteredNews = state.news.filter((news) => new Date(news.createdAt) >= sixMonthsAgo)
        return filteredNews
      }
      if (state.filter === 'new') {
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        const filteredNews = state.news.filter((news) => new Date(news.createdAt) >= thirtyDaysAgo)
        // console.log(filteredNews)
        return filteredNews
      }
      return state.news
    },
    getNewsCount: (state) => (filter) => {
      if (filter === 'all') {
        const sixMonthsAgo = new Date()
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
        return state.news.filter((news) => new Date(news.createdAt) >= sixMonthsAgo).length
      }
      if (filter === 'new') {
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        return state.news.filter((news) => new Date(news.createdAt) >= thirtyDaysAgo).length
      }
      return 0
    },
    getNewsArchive(state) {
      const sixMonthsAgo = new Date()
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
      return state.newsMock.filter((news) => new Date(news.date) < sixMonthsAgo)
    },
    getLatestNews: (state) => state.news.slice(0, 3),
    getNewsById: (state) => (id) => {
      return state.news.find((item) => item.id === id)
    },
  },
})

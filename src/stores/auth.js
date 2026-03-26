import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null
  }),
  actions: {
    login(account, password) {
      // 模拟登录
      console.log('登录', account, password)
    },
    register(phone, captcha, password) {
      // 模拟注册
      console.log('注册', phone, captcha, password)
    }
  }
})
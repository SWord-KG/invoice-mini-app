import { wxLogin, getUserInfo, logout } from '@/api/auth'

const state = {
  token: '',
  userInfo: null,
  isLogin: false
}

const mutations = {
  SET_TOKEN(state, token) { state.token = token; state.isLogin = !!token },
  SET_USER_INFO(state, info) { state.userInfo = info },
  CLEAR_USER(state) { state.token = ''; state.userInfo = null; state.isLogin = false }
}

const actions = {
  setToken({ commit }, token) {
    uni.setStorageSync('token', token)
    commit('SET_TOKEN', token)
  },
  async wxLogin({ commit, dispatch }, code) {
    const res = await wxLogin(code)
    if (res.data.token) {
      await dispatch('setToken', res.data.token)
      await dispatch('fetchUserInfo')
    }
    return res
  },
  async fetchUserInfo({ commit }) {
    const res = await getUserInfo()
    commit('SET_USER_INFO', res.data)
    return res
  },
  async doLogout({ commit }) {
    try { await logout() } catch (e) { /* 忽略错误 */ }
    uni.removeStorageSync('token')
    commit('CLEAR_USER')
  }
}

const getters = {
  isLoggedIn: state => state.isLogin,
  userName: state => state.userInfo?.name || '未登录',
  userAvatar: state => state.userInfo?.avatar || ''
}

export default { namespaced: true, state, mutations, actions, getters }

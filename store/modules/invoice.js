import { getInvoiceList, getInvoiceDetail, ocrInvoice, submitInvoice, deleteInvoice, getExpenseStats } from '@/api/invoice'

const state = {
  list: [],
  current: null,
  stats: null,
  loading: false,
  page: 1,
  total: 0,
  ocrResult: null,
  ocrLoading: false
}

const mutations = {
  SET_LIST(state, { list, append }) {
    state.list = append ? [...state.list, ...list] : list
  },
  SET_CURRENT(state, invoice) { state.current = invoice },
  SET_STATS(state, stats) { state.stats = stats },
  SET_LOADING(state, loading) { state.loading = loading },
  SET_PAGE(state, page) { state.page = page },
  SET_TOTAL(state, total) { state.total = total },
  SET_OCR_RESULT(state, result) { state.ocrResult = result },
  SET_OCR_LOADING(state, loading) { state.ocrLoading = loading },
  ADD_INVOICE(state, invoice) { state.list.unshift(invoice); state.total++ },
  REMOVE_INVOICE(state, id) {
    state.list = state.list.filter(i => i.id !== id)
    state.total--
  }
}

const actions = {
  async fetchList({ commit }, { page = 1, keyword = '', type = '' } = {}) {
    commit('SET_LOADING', true)
    try {
      const res = await getInvoiceList({ page, keyword, type, per_page: 20 })
      commit('SET_LIST', { list: res.data.data || [], append: page > 1 })
      commit('SET_PAGE', page)
      commit('SET_TOTAL', res.data.total || 0)
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async fetchDetail({ commit }, id) {
    const res = await getInvoiceDetail(id)
    commit('SET_CURRENT', res.data)
    return res
  },
  async scanInvoice({ commit }, filePath) {
    commit('SET_OCR_LOADING', true)
    try {
      const res = await ocrInvoice(filePath)
      commit('SET_OCR_RESULT', res.data)
      return res
    } finally {
      commit('SET_OCR_LOADING', false)
    }
  },
  async submitInvoice({ commit }, data) {
    const res = await submitInvoice(data)
    commit('ADD_INVOICE', res.data)
    return res
  },
  async removeInvoice({ commit }, id) {
    await deleteInvoice(id)
    commit('REMOVE_INVOICE', id)
  },
  async fetchStats({ commit }, params = {}) {
    const res = await getExpenseStats(params)
    commit('SET_STATS', res.data)
    return res
  },
  clearOcrResult({ commit }) { commit('SET_OCR_RESULT', null) }
}

const getters = {
  invoiceList: state => state.list,
  invoiceCount: state => state.total,
  currentInvoice: state => state.current,
  expenseStats: state => state.stats,
  isLoading: state => state.loading,
  ocrData: state => state.ocrResult,
  isOcrLoading: state => state.ocrLoading
}

export default { namespaced: true, state, mutations, actions, getters }

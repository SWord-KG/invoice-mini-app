import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
import invoice from './modules/invoice'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: { user, invoice },
  strict: process.env.NODE_ENV !== 'production'
})

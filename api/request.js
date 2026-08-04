/**
 * 统一请求封装 - 支持 REST API、登录鉴权、Token管理
 * 对应 Laravel 后端 + Laravel Sanctum/Passport 鉴权体系
 */
const BASE_URL = 'https://api.example.com/api/v1'

const request = (options) => {
  const token = uni.getStorageSync('token')
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      timeout: options.timeout || 15000,
      success: (res) => {
        const { statusCode, data } = res
        if (statusCode === 401) {
          uni.removeStorageSync('token')
          uni.reLaunch({ url: '/pages/index/index' })
          reject(new Error('登录已过期'))
          return
        }
        if (statusCode >= 200 && statusCode < 300) {
          resolve(data)
        } else {
          uni.showToast({ title: data.message || '请求失败', icon: 'none' })
          reject(data)
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常，请稍后重试', icon: 'none' })
        reject(err)
      }
    })
  })
}

export const get = (url, data) => request({ url, method: 'GET', data })
export const post = (url, data) => request({ url, method: 'POST', data })
export const put = (url, data) => request({ url, method: 'PUT', data })
export const del = (url, data) => request({ url, method: 'DELETE', data })
export const upload = (url, filePath, formData = {}) => {
  const token = uni.getStorageSync('token')
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: BASE_URL + url,
      filePath,
      name: 'file',
      formData,
      header: { 'Authorization': token ? `Bearer ${token}` : '' },
      success: (res) => {
        try { resolve(JSON.parse(res.data)) }
        catch { reject(res) }
      },
      fail: reject
    })
  })
}

export default { get, post, put, del, upload }

import { post, get } from './request'

/** 微信登录 */
export const wxLogin = (code) => post('/auth/wechat-login', { code })

/** 手机号登录 */
export const phoneLogin = (phone, code) => post('/auth/phone-login', { phone, code })

/** 发送验证码 */
export const sendSmsCode = (phone) => post('/auth/send-sms', { phone })

/** 获取用户信息 */
export const getUserInfo = () => get('/auth/user-info')

/** 刷新Token */
export const refreshToken = () => post('/auth/refresh-token')

/** 退出登录 */
export const logout = () => post('/auth/logout')

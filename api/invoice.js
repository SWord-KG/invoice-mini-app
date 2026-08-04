import { get, post, put, del, upload } from './request'

/** 获取发票列表 - 支持分页与筛选 */
export const getInvoiceList = (params) => get('/invoices', params)

/** 获取发票详情 */
export const getInvoiceDetail = (id) => get(`/invoices/${id}`)

/** OCR识别发票图片 - AI识别核心接口 */
export const ocrInvoice = (filePath) => upload('/ai/ocr-invoice', filePath)

/** 提交发票信息（OCR结果确认后） */
export const submitInvoice = (data) => post('/invoices', data)

/** 更新发票信息 */
export const updateInvoice = (id, data) => put(`/invoices/${id}`, data)

/** 删除发票 */
export const deleteInvoice = (id) => del(`/invoices/${id}`)

/** AI发票分类（大模型分析） */
export const classifyInvoice = (id) => post(`/ai/classify-invoice/${id}`)

/** 获取费用统计 */
export const getExpenseStats = (params) => get('/stats/expense', params)

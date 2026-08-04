/** 金额格式化（分→元,保留2位小数） */
export const formatAmount = (fen) => {
  const yuan = Number(fen) / 100
  return yuan.toFixed(2)
}

/** 金额展示（带千分位） */
export const formatCurrency = (fen) => {
  const yuan = (Number(fen) / 100).toFixed(2)
  const parts = yuan.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `¥${parts.join('.')}`
}

/** 日期格式化 */
export const formatDate = (dateStr, fmt = 'YYYY-MM-DD') => {
  const d = new Date(dateStr)
  const map = { YYYY: d.getFullYear(), MM: String(d.getMonth() + 1).padStart(2, '0'), DD: String(d.getDate()).padStart(2, '0'), HH: String(d.getHours()).padStart(2, '0'), mm: String(d.getMinutes()).padStart(2, '0'), ss: String(d.getSeconds()).padStart(2, '0') }
  return fmt.replace(/YYYY|MM|DD|HH|mm|ss/g, (k) => map[k])
}

/** 发票类型映射 */
export const invoiceTypeMap = {
  'vat_special': { label: '增值税专票', color: '#2979FF' },
  'vat_normal': { label: '增值税普票', color: '#18B760' },
  'electronic': { label: '电子发票', color: '#FF9500' },
  'receipt': { label: '收据', color: '#909399' }
}

export const getInvoiceTypeLabel = (type) => invoiceTypeMap[type]?.label || '其他'
export const getInvoiceTypeColor = (type) => invoiceTypeMap[type]?.color || '#909399'

/** 发票号码校验（增值税普通发票8位，专票10位） */
export const validateInvoiceNo = (no) => /^\d{8,10}$/.test(no)

/** 发票代码校验 */
export const validateInvoiceCode = (code) => /^\d{10,12}$/.test(code)

/** 金额校验 */
export const validateAmount = (amount) => /^\d+(\.\d{1,2})?$/.test(amount) && parseFloat(amount) > 0

/** 统一社会信用代码校验 */
export const validateTaxNo = (no) => /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/.test(no)

/** 手机号校验 */
export const validatePhone = (phone) => /^1[3-9]\d{9}$/.test(phone)

<template>
  <view class="scan-page">
    <!-- 引导区 -->
    <view class="scan-guide" v-if="!imagePath && !ocrData">
      <view class="guide-icon">📷</view>
      <text class="guide-title">拍照识别发票</text>
      <text class="guide-desc">支持增值税发票、电子发票等常见票据类型</text>
      <text class="guide-desc">AI自动识别发票号码、金额、日期、税号等关键字段</text>
      <view class="guide-tips">
        <text class="tip-item">✅ 确保发票平整、光线充足</text>
        <text class="tip-item">✅ 图片清晰、文字完整可见</text>
        <text class="tip-item">✅ 支持JPG、PNG格式</text>
      </view>
      <button class="capture-btn" @click="chooseImage">📸 拍照 / 相册选择</button>
    </view>

    <!-- 图片预览 -->
    <view class="preview-section" v-if="imagePath && !ocrData">
      <image class="preview-img" :src="imagePath" mode="widthFix" />
      <view class="preview-actions">
        <button class="action-btn secondary" @click="rechooseImage">重选照片</button>
        <button class="action-btn primary" @click="startOcr" :loading="ocrLoading">
          🤖 {{ ocrLoading ? 'AI识别中...' : '开始AI识别' }}
        </button>
      </view>
    </view>

    <!-- OCR识别结果 -->
    <view class="ocr-result" v-if="ocrData">
      <view class="result-header">
        <text class="result-title">🤖 AI识别结果</text>
        <text class="result-confidence">
          置信度: {{ (ocrData.confidence * 100).toFixed(0) }}%
        </text>
      </view>

      <view class="result-card">
        <!-- 发票类型 -->
        <view class="field-row">
          <text class="field-label">发票类型</text>
          <text class="field-value type-badge" :style="{ backgroundColor: getInvoiceTypeColor(ocrData.invoice_type) }">
            {{ getInvoiceTypeLabel(ocrData.invoice_type) }}
          </text>
        </view>

        <!-- 发票号码 -->
        <view class="field-row">
          <text class="field-label">发票号码</text>
          <input class="field-input" v-model="ocrData.invoice_no" placeholder="请输入发票号码" />
        </view>

        <!-- 发票代码 -->
        <view class="field-row" v-if="ocrData.invoice_code">
          <text class="field-label">发票代码</text>
          <input class="field-input" v-model="ocrData.invoice_code" placeholder="请输入发票代码" />
        </view>

        <!-- 开票日期 -->
        <view class="field-row">
          <text class="field-label">开票日期</text>
          <picker mode="date" :value="ocrData.invoice_date" @change="onDateChange">
            <text class="field-value" :class="{ placeholder: !ocrData.invoice_date }">
              {{ ocrData.invoice_date || '请选择日期' }}
            </text>
          </picker>
        </view>

        <!-- 金额 -->
        <view class="field-row highlight">
          <text class="field-label">发票金额</text>
          <input class="field-input amount-input" v-model="ocrData.amount" type="digit" placeholder="0.00" />
          <text class="field-unit">元</text>
        </view>

        <!-- 销方名称 -->
        <view class="field-row">
          <text class="field-label">销售方</text>
          <input class="field-input" v-model="ocrData.seller_name" placeholder="销售方名称" />
        </view>

        <!-- 销方税号 -->
        <view class="field-row" v-if="ocrData.seller_tax_no">
          <text class="field-label">销方税号</text>
          <input class="field-input" v-model="ocrData.seller_tax_no" placeholder="统一社会信用代码" />
        </view>

        <!-- 购方名称 -->
        <view class="field-row">
          <text class="field-label">购买方</text>
          <input class="field-input" v-model="ocrData.buyer_name" placeholder="购买方名称（自动填充）" />
        </view>

        <!-- AI分类建议 -->
        <view class="field-row ai-suggest" v-if="ocrData.ai_category">
          <text class="field-label">🤖 AI分类建议</text>
          <text class="field-value text-primary">{{ ocrData.ai_category }}</text>
        </view>

        <!-- 备注 -->
        <view class="field-row">
          <text class="field-label">备注</text>
          <input class="field-input" v-model="ocrData.remark" placeholder="添加备注信息" />
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="result-actions">
        <button class="action-btn secondary" @click="resetScan">重新识别</button>
        <button class="action-btn primary" @click="confirmSubmit" :loading="submitting">
          {{ submitting ? '保存中...' : '✅ 确认保存' }}
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { getInvoiceTypeLabel, getInvoiceTypeColor } from '@/utils/format'

export default {
  data() {
    return { imagePath: '', submitting: false }
  },
  computed: {
    ...mapGetters('invoice', ['ocrData', 'isOcrLoading']),
    ocrLoading() { return this.isOcrLoading }
  },
  methods: {
    getInvoiceTypeLabel, getInvoiceTypeColor,
    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['camera', 'album'],
        success: (res) => { this.imagePath = res.tempFilePaths[0] }
      })
    },
    rechooseImage() { this.imagePath = ''; this.$store.dispatch('invoice/clearOcrResult') },
    resetScan() { this.imagePath = ''; this.$store.dispatch('invoice/clearOcrResult') },
    async startOcr() {
      if (!this.imagePath) return
      await this.$store.dispatch('invoice/scanInvoice', this.imagePath)
    },
    onDateChange(e) { if (this.ocrData) { this.ocrData.invoice_date = e.detail.value } },
    async confirmSubmit() {
      const data = this.ocrData
      if (!data.invoice_no || !data.amount || !data.invoice_date) {
        uni.showToast({ title: '请完善发票号码、金额和日期', icon: 'none' })
        return
      }
      this.submitting = true
      try {
        await this.$store.dispatch('invoice/submitInvoice', {
          invoice_no: data.invoice_no,
          invoice_code: data.invoice_code,
          invoice_date: data.invoice_date,
          amount: Math.round(parseFloat(data.amount) * 100),
          type: data.invoice_type,
          seller_name: data.seller_name,
          seller_tax_no: data.seller_tax_no,
          buyer_name: data.buyer_name,
          ai_category: data.ai_category,
          remark: data.remark
        })
        uni.showToast({ title: '发票保存成功', icon: 'success' })
        setTimeout(() => { uni.switchTab({ url: '/pages/invoice/list' }) }, 1200)
      } catch (e) {
        uni.showToast({ title: '保存失败，请重试', icon: 'none' })
      } finally {
        this.submitting = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.scan-page { min-height: 100vh; background: $uni-bg-color; }
.scan-guide { padding: 80rpx $uni-spacing-lg; text-align: center; display: flex; flex-direction: column; align-items: center; }
.guide-icon { font-size: 100rpx; margin-bottom: 24rpx; }
.guide-title { font-size: 40rpx; font-weight: bold; margin-bottom: 16rpx; }
.guide-desc { font-size: $uni-font-size-base; color: $uni-text-color-grey; line-height: 1.6; }
.guide-tips { margin: 32rpx 0; text-align: left; background: #fff; padding: 24rpx; border-radius: $uni-border-radius-base; width: 100%; }
.tip-item { display: block; font-size: $uni-font-size-sm; color: $uni-text-color-grey; line-height: 2; }
.capture-btn { margin-top: 40rpx; background: $uni-color-primary; color: #fff; border: none; border-radius: 48rpx; padding: 20rpx 60rpx; font-size: $uni-font-size-lg; width: 80%; }
.preview-section { padding: $uni-spacing-base; }
.preview-img { width: 100%; border-radius: $uni-border-radius-base; margin-bottom: 24rpx; }
.preview-actions { display: flex; gap: 20rpx; }
.action-btn { flex: 1; border-radius: 48rpx; padding: 20rpx; font-size: $uni-font-size-base; border: none; text-align: center; }
.action-btn.primary { background: $uni-color-primary; color: #fff; }
.action-btn.secondary { background: #fff; color: $uni-color-primary; border: 2rpx solid $uni-color-primary; }
.ocr-result { padding: $uni-spacing-base; }
.result-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24rpx; }
.result-title { font-size: 36rpx; font-weight: bold; }
.result-confidence { font-size: $uni-font-size-sm; color: $uni-color-success; background: #E8F5E9; padding: 4rpx 16rpx; border-radius: 20rpx; }
.result-card { background: #fff; border-radius: $uni-border-radius-base; padding: 24rpx; }
.field-row { display: flex; align-items: center; padding: 20rpx 0; border-bottom: 1rpx solid #F0F0F0; }
.field-row:last-child { border-bottom: none; }
.field-label { width: 160rpx; font-size: $uni-font-size-base; color: $uni-text-color-grey; flex-shrink: 0; }
.field-value { flex: 1; font-size: $uni-font-size-base; }
.field-input { flex: 1; font-size: $uni-font-size-base; text-align: right; }
.amount-input { font-size: $uni-font-size-xl; font-weight: bold; color: $uni-color-primary; }
.field-unit { font-size: $uni-font-size-base; color: $uni-text-color-light; margin-left: 8rpx; }
.type-badge { color: #fff; padding: 4rpx 16rpx; border-radius: 8rpx; font-size: $uni-font-size-sm; }
.placeholder { color: $uni-text-color-light; }
.highlight { background: #F8FBFF; }
.ai-suggest { background: #F3E5F5; border-radius: $uni-border-radius-sm; padding-left: 8rpx; }
.result-actions { display: flex; gap: 20rpx; margin-top: 32rpx; margin-bottom: 40rpx; }
</style>

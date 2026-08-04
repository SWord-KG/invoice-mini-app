<template>
  <view class="detail-page">
    <view class="detail-card" v-if="invoice">
      <!-- 金额展示 -->
      <view class="amount-section">
        <text class="amount-label">发票金额</text>
        <text class="amount-value">{{ formatCurrency(invoice.amount) }}</text>
        <text class="type-badge" :style="{ backgroundColor: getInvoiceTypeColor(invoice.type) }">
          {{ getInvoiceTypeLabel(invoice.type) }}
        </text>
      </view>

      <!-- 详细信息 -->
      <view class="info-section">
        <view class="info-row">
          <text class="info-label">发票号码</text>
          <text class="info-value">{{ invoice.invoice_no }}</text>
        </view>
        <view class="info-row" v-if="invoice.invoice_code">
          <text class="info-label">发票代码</text>
          <text class="info-value">{{ invoice.invoice_code }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">开票日期</text>
          <text class="info-value">{{ formatDate(invoice.invoice_date) }}</text>
        </view>
        <view class="info-row" v-if="invoice.seller_name">
          <text class="info-label">销售方</text>
          <text class="info-value">{{ invoice.seller_name }}</text>
        </view>
        <view class="info-row" v-if="invoice.seller_tax_no">
          <text class="info-label">销方税号</text>
          <text class="info-value">{{ invoice.seller_tax_no }}</text>
        </view>
        <view class="info-row" v-if="invoice.buyer_name">
          <text class="info-label">购买方</text>
          <text class="info-value">{{ invoice.buyer_name }}</text>
        </view>
        <view class="info-row" v-if="invoice.ai_category">
          <text class="info-label">AI分类</text>
          <text class="info-value text-primary">🏷️ {{ invoice.ai_category }}</text>
        </view>
        <view class="info-row" v-if="invoice.remark">
          <text class="info-label">备注</text>
          <text class="info-value">{{ invoice.remark }}</text>
        </view>
      </view>

      <!-- 操作 -->
      <view class="action-section">
        <button class="action-btn primary" @click="editInvoice">✏️ 编辑</button>
        <button class="action-btn danger" @click="confirmDelete">🗑️ 删除</button>
      </view>
    </view>

    <view class="loading-state" v-else>
      <text>加载中...</text>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'
import { formatCurrency, formatDate, getInvoiceTypeLabel, getInvoiceTypeColor } from '@/utils/format'

export default {
  computed: {
    ...mapGetters('invoice', ['currentInvoice']),
    invoice() { return this.currentInvoice }
  },
  methods: {
    formatCurrency, formatDate, getInvoiceTypeLabel, getInvoiceTypeColor,
    editInvoice() { uni.navigateTo({ url: `/pages/invoice/detail?id=${this.invoice.id}&edit=1` }) },
    confirmDelete() {
      uni.showModal({
        title: '确认删除', content: `确定删除发票 ${this.invoice.invoice_no}？`,
        success: async (res) => {
          if (res.confirm) {
            await this.$store.dispatch('invoice/removeInvoice', this.invoice.id)
            uni.showToast({ title: '已删除', icon: 'success' })
            setTimeout(() => uni.navigateBack(), 1200)
          }
        }
      })
    }
  },
  onLoad(options) {
    if (options.id) {
      this.$store.dispatch('invoice/fetchDetail', options.id)
    }
  }
}
</script>

<style lang="scss" scoped>
.detail-page { padding: $uni-spacing-base; }
.detail-card { background: #fff; border-radius: $uni-border-radius-base; overflow: hidden; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06); }
.amount-section { background: linear-gradient(135deg, #2979FF, #1565C0); padding: 40rpx; text-align: center; color: #fff; }
.amount-label { font-size: $uni-font-size-sm; opacity: 0.8; display: block; }
.amount-value { font-size: 60rpx; font-weight: bold; display: block; margin: 8rpx 0; }
.type-badge { display: inline-block; padding: 6rpx 20rpx; border-radius: 20rpx; font-size: $uni-font-size-sm; }
.info-section { padding: 24rpx; }
.info-row { display: flex; padding: 20rpx 0; border-bottom: 1rpx solid #F0F0F0; }
.info-row:last-child { border-bottom: none; }
.info-label { width: 160rpx; color: $uni-text-color-grey; font-size: $uni-font-size-base; }
.info-value { flex: 1; font-size: $uni-font-size-base; text-align: right; word-break: break-all; }
.action-section { display: flex; gap: 20rpx; padding: 24rpx; padding-top: 0; }
.action-btn { flex: 1; border-radius: 48rpx; padding: 20rpx; font-size: $uni-font-size-base; border: none; text-align: center; }
.action-btn.primary { background: $uni-color-primary; color: #fff; }
.action-btn.danger { background: #fff; color: $uni-color-danger; border: 2rpx solid $uni-color-danger; }
.loading-state { text-align: center; padding: 160rpx 0; color: $uni-text-color-light; }
</style>

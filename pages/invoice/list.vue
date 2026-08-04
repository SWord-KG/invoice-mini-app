<template>
  <view class="list-page">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <input class="search-input" v-model="keyword" placeholder="搜索发票号码/公司名" confirm-type="search" @confirm="onSearch" />
      <picker class="type-picker" mode="selector" :range="typeOptions" range-key="label" @change="onTypeChange">
        <text class="picker-text">{{ typeOptions[typeIndex].label }} ▾</text>
      </picker>
    </view>

    <!-- 列表 -->
    <scroll-view class="invoice-scroll" scroll-y @scrolltolower="loadMore" v-if="list.length > 0">
      <view class="invoice-card" v-for="item in list" :key="item.id" @click="goDetail(item.id)">
        <view class="card-header">
          <text class="type-badge" :style="{ backgroundColor: getInvoiceTypeColor(item.type) }">
            {{ getInvoiceTypeLabel(item.type) }}
          </text>
          <text class="card-date">{{ formatDate(item.invoice_date) }}</text>
        </view>
        <view class="card-body">
          <text class="card-amount">{{ formatCurrency(item.amount) }}</text>
          <text class="card-no">No. {{ item.invoice_no }}</text>
        </view>
        <view class="card-footer" v-if="item.seller_name || item.ai_category">
          <text class="card-company" v-if="item.seller_name">{{ item.seller_name }}</text>
          <text class="card-category" v-if="item.ai_category">🏷️ {{ item.ai_category }}</text>
        </view>
        <view class="card-actions">
          <text class="action-item" @click.stop="editInvoice(item)">✏️ 编辑</text>
          <text class="action-item danger" @click.stop="confirmDelete(item)">🗑️ 删除</text>
        </view>
      </view>
      <view class="load-more" v-if="loading">
        <text>加载中...</text>
      </view>
      <view class="load-more" v-if="!hasMore && list.length > 0">
        <text>— 已加载全部 —</text>
      </view>
    </scroll-view>

    <view class="empty-state" v-else-if="!loading">
      <text class="empty-icon">📋</text>
      <text class="empty-text">暂无发票记录</text>
      <button class="empty-btn" @click="goScan">去拍照识别</button>
    </view>

    <!-- 浮动按钮 -->
    <view class="float-btn" @click="goScan">📷</view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'
import { formatCurrency, formatDate, getInvoiceTypeLabel, getInvoiceTypeColor } from '@/utils/format'

export default {
  data() {
    return {
      keyword: '',
      typeIndex: 0,
      typeOptions: [
        { label: '全部类型', value: '' },
        { label: '增值税专票', value: 'vat_special' },
        { label: '增值税普票', value: 'vat_normal' },
        { label: '电子发票', value: 'electronic' },
        { label: '收据', value: 'receipt' }
      ]
    }
  },
  computed: {
    ...mapGetters('invoice', ['invoiceList', 'isLoading', 'invoiceCount']),
    list() { return this.invoiceList },
    loading() { return this.isLoading },
    hasMore() { return this.list.length < this.invoiceCount }
  },
  methods: {
    formatCurrency, formatDate, getInvoiceTypeLabel, getInvoiceTypeColor,
    goScan() { uni.navigateTo({ url: '/pages/invoice/scan' }) },
    goDetail(id) { uni.navigateTo({ url: `/pages/invoice/detail?id=${id}` }) },
    editInvoice(item) { uni.navigateTo({ url: `/pages/invoice/detail?id=${item.id}&edit=1` }) },
    onSearch() { this.$store.dispatch('invoice/fetchList', { page: 1, keyword: this.keyword }) },
    onTypeChange(e) {
      this.typeIndex = e.detail.value
      const type = this.typeOptions[this.typeIndex].value
      this.$store.dispatch('invoice/fetchList', { page: 1, keyword: this.keyword, type })
    },
    loadMore() {
      if (this.loading || !this.hasMore) return
      this.$store.dispatch('invoice/fetchList', { page: this.list.length / 20 + 1 })
    },
    confirmDelete(item) {
      uni.showModal({
        title: '确认删除',
        content: `确定删除发票 ${item.invoice_no}？`,
        success: async (res) => {
          if (res.confirm) {
            await this.$store.dispatch('invoice/removeInvoice', item.id)
            uni.showToast({ title: '已删除', icon: 'success' })
          }
        }
      })
    }
  },
  onShow() { this.$store.dispatch('invoice/fetchList', { page: 1 }) }
}
</script>

<style lang="scss" scoped>
.list-page { padding: $uni-spacing-base; padding-bottom: 120rpx; }
.search-bar { display: flex; gap: 16rpx; margin-bottom: 24rpx; }
.search-input { flex: 1; background: #fff; border-radius: 40rpx; padding: 16rpx 28rpx; font-size: $uni-font-size-base; }
.type-picker { background: #fff; border-radius: 40rpx; padding: 16rpx 20rpx; display: flex; align-items: center; }
.picker-text { font-size: $uni-font-size-sm; color: $uni-text-color-grey; white-space: nowrap; }
.invoice-card { background: #fff; border-radius: $uni-border-radius-base; padding: 24rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16rpx; }
.type-badge { color: #fff; padding: 4rpx 16rpx; border-radius: 8rpx; font-size: $uni-font-size-sm; }
.card-date { font-size: $uni-font-size-sm; color: $uni-text-color-light; }
.card-body { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12rpx; }
.card-amount { font-size: 42rpx; font-weight: bold; color: $uni-color-primary; }
.card-no { font-size: $uni-font-size-sm; color: $uni-text-color-light; }
.card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 12rpx; border-top: 1rpx solid #F0F0F0; }
.card-company { font-size: $uni-font-size-sm; color: $uni-text-color-grey; }
.card-category { font-size: $uni-font-size-sm; color: $uni-color-warning; }
.card-actions { display: flex; gap: 24rpx; margin-top: 16rpx; padding-top: 12rpx; border-top: 1rpx solid #F0F0F0; }
.action-item { font-size: $uni-font-size-sm; color: $uni-color-primary; }
.action-item.danger { color: $uni-color-danger; }
.empty-state { text-align: center; padding: 160rpx 0; }
.empty-icon { font-size: 80rpx; display: block; margin-bottom: 16rpx; }
.empty-text { font-size: $uni-font-size-base; color: $uni-text-color-light; display: block; }
.empty-btn { margin-top: 32rpx; background: $uni-color-primary; color: #fff; border: none; border-radius: 40rpx; padding: 16rpx 48rpx; display: inline-block; }
.float-btn { position: fixed; bottom: 120rpx; right: 32rpx; width: 96rpx; height: 96rpx; background: $uni-color-primary; color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 44rpx; box-shadow: 0 8rpx 24rpx rgba(41,121,255,0.4); z-index: 99; }
.load-more { text-align: center; padding: 24rpx; color: $uni-text-color-light; font-size: $uni-font-size-sm; }
</style>

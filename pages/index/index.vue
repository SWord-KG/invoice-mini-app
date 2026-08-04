<template>
  <view class="home-page">
    <!-- 顶部搜索 + 用户 -->
    <view class="header">
      <view class="header-top">
        <view class="greeting">
          <text class="greeting-text">你好，</text>
          <text class="user-name">{{ userName }}</text>
        </view>
        <view class="header-actions">
          <text class="scan-btn" @click="goScan">
            <text class="scan-icon">📷</text> 扫发票
          </text>
        </view>
      </view>
    </view>

    <!-- 快捷统计卡片 -->
    <view class="stats-row" v-if="stats">
      <view class="stat-card" @click="goToList('today')">
        <text class="stat-value">{{ stats.today_count || 0 }}</text>
        <text class="stat-label">今日发票</text>
      </view>
      <view class="stat-card" @click="goToList('month')">
        <text class="stat-value text-primary">{{ formatCurrency(stats.month_amount || 0) }}</text>
        <text class="stat-label">本月支出</text>
      </view>
      <view class="stat-card" @click="goList">
        <text class="stat-value">{{ stats.total_count || 0 }}</text>
        <text class="stat-label">累计发票</text>
      </view>
    </view>

    <!-- 功能入口 -->
    <view class="section">
      <view class="section-title">快捷功能</view>
      <view class="feature-grid">
        <view class="feature-item" @click="goScan">
          <view class="feature-icon bg-primary-light">📷</view>
          <text class="feature-text">OCR拍照识别</text>
          <text class="feature-desc">智能识别发票信息</text>
        </view>
        <view class="feature-item" @click="goList">
          <view class="feature-icon bg-success-light">📋</view>
          <text class="feature-text">发票管理</text>
          <text class="feature-desc">查看与管理发票</text>
        </view>
        <view class="feature-item" @click="goExpense">
          <view class="feature-icon bg-warning-light">📊</view>
          <text class="feature-text">费用统计</text>
          <text class="feature-desc">支出分析与报表</text>
        </view>
        <view class="feature-item" @click="goScan">
          <view class="feature-icon bg-danger-light">🤖</view>
          <text class="feature-text">AI分类</text>
          <text class="feature-desc">大模型智能归类</text>
        </view>
      </view>
    </view>

    <!-- 最近发票 -->
    <view class="section">
      <view class="section-title">
        <text>最近发票</text>
        <text class="section-more" @click="goList">查看全部 →</text>
      </view>
      <view v-if="recentList.length > 0">
        <view class="invoice-card" v-for="item in recentList" :key="item.id" @click="goDetail(item.id)">
          <view class="card-left">
            <view class="card-type" :style="{ backgroundColor: getInvoiceTypeColor(item.type) }">
              {{ getInvoiceTypeLabel(item.type) }}
            </view>
          </view>
          <view class="card-center">
            <text class="card-amount">{{ formatCurrency(item.amount) }}</text>
            <text class="card-company" v-if="item.seller_name">{{ item.seller_name }}</text>
          </view>
          <view class="card-right">
            <text class="card-date">{{ formatDate(item.invoice_date) }}</text>
            <text class="card-no">{{ item.invoice_no }}</text>
          </view>
        </view>
      </view>
      <view class="empty-tip" v-else>
        <text>暂无发票，点击上方「扫发票」开始</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { formatCurrency, formatDate, getInvoiceTypeLabel, getInvoiceTypeColor } from '@/utils/format'

export default {
  computed: {
    ...mapGetters('user', ['userName']),
    ...mapGetters('invoice', ['expenseStats', 'invoiceList']),
    stats() { return this.expenseStats },
    recentList() { return this.invoiceList.slice(0, 5) }
  },
  methods: {
    formatCurrency, formatDate, getInvoiceTypeLabel, getInvoiceTypeColor,
    goScan() { uni.navigateTo({ url: '/pages/invoice/scan' }) },
    goList() { uni.switchTab({ url: '/pages/invoice/list' }) },
    goDetail(id) { uni.navigateTo({ url: `/pages/invoice/detail?id=${id}` }) },
    goExpense() { uni.switchTab({ url: '/pages/expense/index' }) }
  },
  onShow() {
    this.$store.dispatch('invoice/fetchStats')
    this.$store.dispatch('invoice/fetchList', { page: 1 })
  }
}
</script>

<style lang="scss" scoped>
.home-page { padding: $uni-spacing-base; padding-top: 0; }
.header { background: linear-gradient(135deg, #2979FF, #1565C0); margin: -$uni-spacing-base -$uni-spacing-base 0; padding: 60rpx $uni-spacing-lg $uni-spacing-lg; }
.header-top { display: flex; justify-content: space-between; align-items: center; }
.greeting { color: #fff; }
.greeting-text { font-size: $uni-font-size-base; opacity: 0.8; }
.user-name { font-size: $uni-font-size-xl; font-weight: bold; }
.scan-btn { background: rgba(255,255,255,0.2); color: #fff; padding: 12rpx 24rpx; border-radius: 40rpx; font-size: $uni-font-size-base; }
.scan-icon { margin-right: 6rpx; }
.stats-row { display: flex; margin: 32rpx 0; gap: 16rpx; }
.stat-card { flex: 1; background: #fff; border-radius: $uni-border-radius-base; padding: 24rpx; text-align: center; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06); }
.stat-value { font-size: 36rpx; font-weight: bold; display: block; }
.stat-label { font-size: $uni-font-size-sm; color: $uni-text-color-light; margin-top: 8rpx; }
.section { margin-top: $uni-spacing-lg; }
.section-title { font-size: $uni-font-size-lg; font-weight: bold; margin-bottom: 20rpx; display: flex; justify-content: space-between; }
.section-more { font-size: $uni-font-size-sm; color: $uni-color-primary; font-weight: normal; }
.feature-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16rpx; }
.feature-item { background: #fff; border-radius: $uni-border-radius-base; padding: 28rpx; text-align: center; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06); }
.feature-icon { width: 72rpx; height: 72rpx; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12rpx; font-size: 36rpx; }
.bg-primary-light { background: #E3F2FD; }
.bg-success-light { background: #E8F5E9; }
.bg-warning-light { background: #FFF3E0; }
.bg-danger-light { background: #FFEBEE; }
.feature-text { font-size: $uni-font-size-base; font-weight: bold; display: block; }
.feature-desc { font-size: $uni-font-size-sm; color: $uni-text-color-light; }
.invoice-card { display: flex; background: #fff; border-radius: $uni-border-radius-base; padding: 24rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); align-items: center; }
.card-type { color: #fff; padding: 4rpx 12rpx; border-radius: 8rpx; font-size: $uni-font-size-sm; }
.card-center { flex: 1; margin-left: 20rpx; }
.card-amount { font-size: $uni-font-size-lg; font-weight: bold; }
.card-company { font-size: $uni-font-size-sm; color: $uni-text-color-grey; display: block; margin-top: 4rpx; }
.card-right { text-align: right; }
.card-date { font-size: $uni-font-size-sm; color: $uni-text-color-light; display: block; }
.card-no { font-size: $uni-font-size-sm; color: $uni-text-color-light; }
.empty-tip { text-align: center; color: $uni-text-color-light; padding: 60rpx 0; }
</style>

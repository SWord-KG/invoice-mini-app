<template>
  <view class="expense-page">
    <!-- 总览卡片 -->
    <view class="overview-card">
      <text class="overview-title">本月支出</text>
      <text class="overview-amount">{{ formatCurrency(monthAmount) }}</text>
      <view class="overview-row">
        <view class="overview-item">
          <text class="ov-label">本月发票</text>
          <text class="ov-value">{{ monthCount }} 张</text>
        </view>
        <view class="overview-item">
          <text class="ov-label">本月日均</text>
          <text class="ov-value">{{ formatCurrency(dailyAvg) }}</text>
        </view>
        <view class="overview-item">
          <text class="ov-label">同比</text>
          <text class="ov-value" :class="trendClass">
            {{ trendText }}
          </text>
        </view>
      </view>
    </view>

    <!-- 分类统计 -->
    <view class="section">
      <text class="section-title">费用分类统计</text>
      <view class="category-list" v-if="categories.length > 0">
        <view class="category-item" v-for="cat in categories" :key="cat.name">
          <view class="cat-info">
            <text class="cat-name">{{ cat.icon }} {{ cat.name }}</text>
            <text class="cat-amount">{{ formatCurrency(cat.amount) }}</text>
          </view>
          <view class="cat-bar">
            <view class="cat-fill" :style="{ width: cat.percent + '%', backgroundColor: cat.color }"></view>
          </view>
          <text class="cat-count">{{ cat.count }}张 · {{ cat.percent }}%</text>
        </view>
      </view>
      <view class="empty-tip" v-else>
        <text>本月暂无费用统计</text>
      </view>
    </view>

    <!-- 月度趋势 -->
    <view class="section">
      <text class="section-title">月度趋势</text>
      <view class="trend-chart" v-if="trendData.length > 0">
        <view class="trend-bar-wrap" v-for="item in trendData" :key="item.month">
          <view class="trend-bar" :style="{ height: getBarHeight(item.amount) + 'px', backgroundColor: '#2979FF' }">
          </view>
          <text class="trend-label">{{ item.month }}</text>
          <text class="trend-value">{{ formatCurrency(item.amount) }}</text>
        </view>
      </view>
      <view class="empty-tip" v-else>
        <text>暂无趋势数据</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'
import { formatCurrency } from '@/utils/format'

export default {
  computed: {
    ...mapGetters('invoice', ['expenseStats']),
    stats() { return this.expenseStats || {} },
    monthAmount() { return this.stats.month_amount || 0 },
    monthCount() { return this.stats.month_count || 0 },
    dailyAvg() { return this.stats.daily_avg || 0 },
    trend() { return this.stats.trend || 0 },
    trendClass() { return this.trend > 0 ? 'text-danger' : 'text-success' },
    trendText() {
      const t = this.trend
      return (t > 0 ? '+' : '') + t + '%'
    },
    categories() { return this.stats.categories || [] },
    trendData() { return this.stats.monthly_trend || [] }
  },
  methods: {
    formatCurrency,
    getBarHeight(amount) {
      const max = Math.max(...this.trendData.map(i => i.amount), 1)
      return Math.max((amount / max) * 160, 8)
    }
  },
  onShow() {
    this.$store.dispatch('invoice/fetchStats', { period: 'month' })
  }
}
</script>

<style lang="scss" scoped>
.expense-page { padding: $uni-spacing-base; }
.overview-card { background: linear-gradient(135deg, #2979FF, #1565C0); border-radius: $uni-border-radius-lg; padding: 36rpx; color: #fff; margin-bottom: 24rpx; }
.overview-title { font-size: $uni-font-size-base; opacity: 0.8; }
.overview-amount { font-size: 64rpx; font-weight: bold; display: block; margin: 16rpx 0; }
.overview-row { display: flex; justify-content: space-between; padding-top: 20rpx; border-top: 1rpx solid rgba(255,255,255,0.2); }
.overview-item { text-align: center; flex: 1; }
.ov-label { font-size: $uni-font-size-sm; opacity: 0.8; display: block; }
.ov-value { font-size: $uni-font-size-base; font-weight: bold; }
.section { margin-bottom: 32rpx; }
.section-title { font-size: $uni-font-size-lg; font-weight: bold; margin-bottom: 20rpx; display: block; }
.category-item { background: #fff; border-radius: $uni-border-radius-base; padding: 20rpx; margin-bottom: 12rpx; }
.cat-info { display: flex; justify-content: space-between; margin-bottom: 12rpx; }
.cat-name { font-size: $uni-font-size-base; }
.cat-amount { font-size: $uni-font-size-base; font-weight: bold; }
.cat-bar { height: 8rpx; background: #F0F0F0; border-radius: 4rpx; overflow: hidden; margin-bottom: 8rpx; }
.cat-fill { height: 100%; border-radius: 4rpx; transition: width 0.5s; }
.cat-count { font-size: $uni-font-size-sm; color: $uni-text-color-light; }
.trend-chart { display: flex; align-items: flex-end; gap: 16rpx; height: 280rpx; background: #fff; border-radius: $uni-border-radius-base; padding: 32rpx 16rpx 80rpx; }
.trend-bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; }
.trend-bar { width: 100%; max-width: 48rpx; border-radius: 8rpx 8rpx 0 0; min-height: 4rpx; }
.trend-label { font-size: 18rpx; color: $uni-text-color-light; margin-top: 8rpx; }
.trend-value { font-size: 16rpx; color: $uni-text-color-grey; margin-top: 4rpx; }
.empty-tip { text-align: center; padding: 60rpx 0; color: $uni-text-color-light; }
</style>
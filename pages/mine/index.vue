<template>
  <view class="mine-page">
    <!-- 用户信息 -->
    <view class="user-card">
      <image class="avatar" :src="userAvatar || '/static/icons/default-avatar.png'" mode="aspectFill" />
      <view class="user-info">
        <text class="user-name-display">{{ userName }}</text>
        <text class="user-company">易财云 · 发票识别管家</text>
      </view>
      <text class="edit-btn">✏️</text>
    </view>

    <!-- 统计数据 -->
    <view class="stats-row">
      <view class="stat-item" @click="goList">
        <text class="stat-num">{{ stats.total_count || 0 }}</text>
        <text class="stat-desc">累计发票</text>
      </view>
      <view class="stat-item" @click="goExpense">
        <text class="stat-num">{{ formatCurrency(stats.total_amount || 0) }}</text>
        <text class="stat-desc">累计金额</text>
      </view>
      <view class="stat-item">
        <text class="stat-num">{{ stats.month_count || 0 }}</text>
        <text class="stat-desc">本月新增</text>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="menu-section">
      <view class="menu-item" @click="goList">
        <text class="menu-icon">📋</text>
        <text class="menu-text">我的发票</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item" @click="goExpense">
        <text class="menu-icon">📊</text>
        <text class="menu-text">费用报表</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item" @click="goScan">
        <text class="menu-icon">🤖</text>
        <text class="menu-text">AI识别记录</text>
        <text class="menu-arrow">→</text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-item">
        <text class="menu-icon">⚙️</text>
        <text class="menu-text">设置</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item">
        <text class="menu-icon">❓</text>
        <text class="menu-text">帮助与反馈</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于</text>
        <text class="menu-arrow">→</text>
        <text class="menu-version">v1.0.0</text>
      </view>
    </view>

    <!-- 技术栈展示 -->
    <view class="tech-section">
      <text class="tech-title">技术架构</text>
      <view class="tech-tags">
        <text class="tech-tag">uni-app</text>
        <text class="tech-tag">Vue 2</text>
        <text class="tech-tag">Vuex</text>
        <text class="tech-tag">Laravel API</text>
        <text class="tech-tag">MySQL</text>
        <text class="tech-tag">Redis</text>
        <text class="tech-tag">OCR AI</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'
import { formatCurrency } from '@/utils/format'

export default {
  data() { return { stats: {} } },
  computed: {
    ...mapGetters('user', ['userName', 'userAvatar'])
  },
  methods: {
    formatCurrency,
    goList() { uni.switchTab({ url: '/pages/invoice/list' }) },
    goExpense() { uni.switchTab({ url: '/pages/expense/index' }) },
    goScan() { uni.navigateTo({ url: '/pages/invoice/scan' }) }
  },
  onShow() {
    this.$store.dispatch('invoice/fetchStats').then(() => {
      this.stats = this.$store.getters['invoice/expenseStats'] || {}
    })
  }
}
</script>

<style lang="scss" scoped>
.mine-page { padding: $uni-spacing-base; padding-top: 40rpx; }
.user-card { display: flex; align-items: center; background: #fff; border-radius: $uni-border-radius-base; padding: 32rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06); }
.avatar { width: 96rpx; height: 96rpx; border-radius: 50%; background: #E3F2FD; }
.user-info { flex: 1; margin-left: 24rpx; }
.user-name-display { font-size: $uni-font-size-xl; font-weight: bold; }
.user-company { font-size: $uni-font-size-sm; color: $uni-text-color-light; display: block; margin-top: 4rpx; }
.edit-btn { font-size: $uni-font-size-lg; }
.stats-row { display: flex; gap: 16rpx; margin-bottom: 24rpx; }
.stat-item { flex: 1; background: #fff; border-radius: $uni-border-radius-base; padding: 28rpx 16rpx; text-align: center; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.stat-num { font-size: 36rpx; font-weight: bold; color: $uni-color-primary; display: block; }
.stat-desc { font-size: $uni-font-size-sm; color: $uni-text-color-light; margin-top: 4rpx; }
.menu-section { background: #fff; border-radius: $uni-border-radius-base; margin-bottom: 20rpx; overflow: hidden; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.menu-item { display: flex; align-items: center; padding: 28rpx 24rpx; border-bottom: 1rpx solid #F5F5F5; }
.menu-item:last-child { border-bottom: none; }
.menu-icon { font-size: 36rpx; margin-right: 20rpx; }
.menu-text { flex: 1; font-size: $uni-font-size-base; }
.menu-arrow { color: $uni-text-color-light; font-size: $uni-font-size-base; }
.menu-version { font-size: $uni-font-size-sm; color: $uni-text-color-light; margin-left: 8rpx; }
.tech-section { background: #fff; border-radius: $uni-border-radius-base; padding: 24rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.tech-title { font-size: $uni-font-size-base; font-weight: bold; margin-bottom: 16rpx; display: block; }
.tech-tags { display: flex; flex-wrap: wrap; gap: 12rpx; }
.tech-tag { background: #E3F2FD; color: $uni-color-primary; padding: 6rpx 16rpx; border-radius: 20rpx; font-size: $uni-font-size-sm; }
</style>

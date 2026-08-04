<template>
  <view class="custom-tabbar">
    <view class="tab-item" v-for="(item, idx) in tabs" :key="idx" @click="switchTab(idx)">
      <text class="tab-icon">{{ item.icon }}</text>
      <text class="tab-text" :class="{ active: idx === current }">{{ item.label }}</text>
    </view>
  </view>
</template>

<script>
export default {
  props: { current: { type: Number, default: 0 } },
  data() {
    return {
      tabs: [
        { icon: '🏠', label: '首页', path: '/pages/index/index' },
        { icon: '📋', label: '发票', path: '/pages/invoice/list' },
        { icon: '📊', label: '统计', path: '/pages/expense/index' },
        { icon: '👤', label: '我的', path: '/pages/mine/index' }
      ]
    }
  },
  methods: {
    switchTab(idx) { uni.switchTab({ url: this.tabs[idx].path }) }
  }
}
</script>

<style lang="scss" scoped>
.custom-tabbar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; background: #fff; border-top: 1rpx solid #E5E5E5; padding: 8rpx 0; padding-bottom: env(safe-area-inset-bottom); z-index: 999; }
.tab-item { flex: 1; text-align: center; padding: 8rpx 0; }
.tab-icon { display: block; font-size: 40rpx; }
.tab-text { font-size: 20rpx; color: #999; }
.tab-text.active { color: #2979FF; font-weight: bold; }
</style>

<template>
  <view class="invoice-card" @click="$emit('click')">
    <view class="card-side" :style="{ backgroundColor: typeColor }"></view>
    <view class="card-body">
      <view class="card-row">
        <text class="card-type" :style="{ color: typeColor }">{{ typeLabel }}</text>
        <text class="card-date">{{ date }}</text>
      </view>
      <view class="card-row">
        <text class="card-amount">¥{{ amount }}</text>
        <text class="card-no">{{ invoiceNo }}</text>
      </view>
      <text class="card-company" v-if="company">{{ company }}</text>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    typeLabel: { type: String, default: '' },
    typeColor: { type: String, default: '#2979FF' },
    date: { type: String, default: '' },
    amount: { type: String, default: '0.00' },
    invoiceNo: { type: String, default: '' },
    company: { type: String, default: '' }
  }
}
</script>

<style lang="scss" scoped>
.invoice-card { display: flex; background: #fff; border-radius: 16rpx; overflow: hidden; margin-bottom: 16rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.card-side { width: 8rpx; }
.card-body { flex: 1; padding: 24rpx; }
.card-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8rpx; }
.card-type { font-size: 24rpx; font-weight: bold; }
.card-date { font-size: 24rpx; color: #999; }
.card-amount { font-size: 36rpx; font-weight: bold; }
.card-no { font-size: 24rpx; color: #999; }
.card-company { font-size: 24rpx; color: #666; margin-top: 4rpx; }
</style>

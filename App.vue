<template>
  <view></view>
</template>

<script>
export default {
  onLaunch() { console.log('[App] 发票识别管家启动'); this.checkLogin() },
  onShow() { console.log('[App] App显示') },
  onHide() { console.log('[App] App隐藏') },
  methods: {
    checkLogin() {
      const token = uni.getStorageSync('token')
      if (token) { this.$store.dispatch('user/setToken', token) }
    }
  }
}
</script>

<style lang="scss">
@import "./uni.scss";
page {
  background-color: $uni-bg-color;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  font-size: $uni-font-size-base;
  color: $uni-text-color;
  box-sizing: border-box;
}
view, text, image, scroll-view { box-sizing: border-box; }
</style>
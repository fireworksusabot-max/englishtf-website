<template>
  <el-header class="top-bar">
    <div class="top-bar-container">
      <div class="logo">Logo</div>
      <div class="buttons">
        <el-button class="sign-up-button" type="text">Sign Up</el-button>
        <el-button class="sign-in-button" type="text">Sign In</el-button>
      </div>
    </div>
  </el-header>
</template>

<script>
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'TopBar',
});
</script>

<style scoped>
.top-bar {
  background-color: #f0f0f0; /* 顶部栏背景色 */
}

.top-bar-container {
  max-width: 1200px; /* 限制顶部栏最大宽度 */
  margin: 0 auto; /* 居中 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px; /* 顶部栏高度 */
}

.logo {
  font-size: 20px; /* Logo 字体大小 */
}

.buttons {
  display: flex;
  align-items: center;
}

.sign-up-button, .sign-in-button {
  margin-left: 15px; /* 按钮之间的间距 */
}
</style>

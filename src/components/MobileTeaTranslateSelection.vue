<!--移动端选择词数翻译文章-->
<template>

  <div class="app-container">
    <div class="text-selection-container">
      <div
          ref="textContainer"
          class="text-content"
      >
        <slot></slot>
      </div>
    </div>

  </div>
</template>

<script setup>

</script>

<style scoped lang="scss">
.app-container {
  margin: 0 auto;
  background: white;
  position: relative; // 相对定位，为浮窗元素提供定位上下文
}


.text-content {
  line-height: 1.6;
  color: #333;
  user-select: text; // 允许用户选择文本

  :deep(p) {
    font-size:10px;
    margin-bottom: 16px;
  }
}

</style>

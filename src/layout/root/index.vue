<template>
  <!--管理员Layout-->
  <div class="content">
    <div class="header">
      <HeaderLayout/>
    </div>
    <div class="main">
      <router-view/>
    </div>
  </div>
</template>

<script setup>
import HeaderLayout from  '@/layout/root/HeaderLayout.vue';

</script>

<style scoped>
.content {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.header,
.footer {
  height: 50px;
  background-color: #409EFF;
}
.main {
  flex: 1;
  display: flex;
}

</style>

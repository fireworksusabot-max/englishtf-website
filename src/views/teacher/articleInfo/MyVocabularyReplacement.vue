<template>
  <div id="my">
    <el-container style="height: 100vh;">
      <el-header>ChatGPT 流式问答聊天框</el-header>
      <el-main>
        <ChatBox />
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { ElContainer, ElHeader, ElMain } from 'element-plus';
import ChatBox from './ChatBox.vue';

export default {
  name: 'App',
  components: {
    ChatBox,
    ElContainer,
    ElHeader,
    ElMain,
  },
};
</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
#my {
  height: 100vh;
}
</style>

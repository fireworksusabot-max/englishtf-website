<template>
  <div style="width: 100%; height: 100%">
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {publisher} from "../../api/task/taskSSEController.js";
import { getToken } from '@/utils/auth'
import {ElNotification} from "element-plus";

function onElNotification(data)  {
  ElNotification({
    title: '消息通知',
    type: 'success',
    // message: h('i', { style: 'color: teal' }, data), // i是斜体的
    message: h('span', { style: 'font-size: 16px;' }, data),
    offset: 50, // 设置距离顶部的偏移量
  })
}
// 建立连接
function createSseConnect(){
  if(window.EventSource){
    // let AuthorizationStr = 'Bearer ' + getToken()
    let AuthorizationStr = getToken()
    const eventSource = new EventSource(import.meta.env.VITE_APP_BASE_API + '/task/sse/subscribe?token='+AuthorizationStr);

    eventSource.onmessage = (event) =>{
      onElNotification(event.data)
      console.log("onmessage:"+": "+event.data)
    };

    eventSource.onopen = (event) =>{
      console.log("onopen:"+": "+event)
    };

    eventSource.onerror = (event) =>{
      console.log("onerror :"+": "+event)
    };

    eventSource.close = (event) =>{
      console.log("close :"+": "+event)
    };

  }else{
    console.error("你的浏览器不支持SSE~")
  }
}
// 存储收到的消息
const messages = ref([])


// 组件挂载时建立SSE连接
onMounted(() => {
  // createSseConnect()
})

// 点击按钮时触发消息推送
const onRefresh = () => {
  const content = 'This is a new message!'
  publisher({ content }).then(() => {
    console.log('Message sent to backend')
  }).catch((err) => {
    console.error('Error sending message:', err)
  })
}
</script>

<style scoped>
</style>

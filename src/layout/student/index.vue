<template>
  <div>
    <!--<Home/>-->
    <div>
      <SSEInform />
      <!--<Test />-->
      <router-view />
    </div>
  </div>

</template>

<script setup>
  import SSEInform from '@/views/student/SSEInform.vue';
  import Test from '@/layout/student/Test.vue'
  // import axios from 'axios';
  import { getToken } from '@/utils/auth';
  // import request from '@/utils/request'
  const notifications = ref([]); // 用来保存接收到的通知


  onMounted(()=>{

    // let token = getToken()
    // const url = `http://localhost:8081/notification/sse/notifications?token=${token}`; // 将 token 添加到 URL 查询参数中
    //
    // const eventSource = new EventSource(url);
    //
    // eventSource.onmessage = function(event) {
    //   console.log("Received message:", event.data);
    // };
    //
    // eventSource.onerror = function(event) {
    //   console.error("SSE Error:", event);
    // };

    // request({
    //   url: '/notification/sse/notifications',
    //   method: 'get'
    // }).then(res=>{
    //   console.log(res)
    // })
  })
  // // 组件挂载时建立连接
  // onMounted(() => {
  //   const url = 'http://localhost:8081/notification/sse/notifications'; // 后端 SSE 的 URL
  //   const token = getToken(); // 获取 Token
  //
  //   // 使用 axios 发起请求
  //   axios
  //       .get(url, {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //         // responseType: 'stream', // 指定响应类型为流
  //       })
  //       .then((response) => {
  //         console.log('response=>',response)
  //         console.log('response=>',response.status)
  //         console.log('response=>',response.data)
  //         // console.log('response=>',response.data.getReader())
  //         // const reader = response.data.getReader(); // 获取流的读取器
  //         // const decoder = new TextDecoder(); // 创建文本解码器
  //         // let buffer = '';
  //         //
  //         // reader.read().then(function processStream({ done, value }) {
  //         //   if (done) return; // 数据流结束
  //         //
  //         //   buffer += decoder.decode(value, { stream: true });
  //         //
  //         //   let boundary = buffer.indexOf('\n\n'); // 查找每个 SSE 消息的结束标记
  //         //   while (boundary !== -1) {
  //         //     const message = buffer.substring(0, boundary);
  //         //     notifications.value.push(message); // 将消息添加到通知列表中
  //         //     buffer = buffer.substring(boundary + 2); // 删除已处理的消息
  //         //     boundary = buffer.indexOf('\n\n'); // 继续查找下一个消息
  //         //   }
  //         //
  //         //   // 打印最新的通知
  //         //   console.log('notifications数据为=>', notifications.value);
  //         //
  //         //   // 继续读取流
  //         //   reader.read().then(processStream);
  //         // });
  //       })
  //       .catch((error) => {
  //         console.error('SSE Error:', error);
  //       });
  //
  // });


 //  import {getToken} from "@/utils/auth.js";
 //
 //  const notifications = ref([]);
 // onMounted(()=>{
 //   const url = "http://127.0.0.1:8081/notification/sse/notifications"; // SSE 端点
 //   const token = getToken();
 //   // 使用 EventSource 连接 SSE
 //   const eventSource = new EventSource(url.value, {
 //     headers: {
 //       'Authorization': 'eyJhbGciOiJIUzUxMiJ9.eyJsb2dpbl91c2VyX2tleSI6IjAzNWU5MTJiLTlkMmUtNGUyMy04YTE4LWM1NDhmMGYwN2JkMyJ9.Y9GxOiF05X-7N4rE3K3qfeVHLUWG-OC1cw1jpVREtgzEwGk9gysSVicughFOEWm6UPKUoKpz8DcQpGgRJGKCkA',
 //     }
 //   });
 //
 //   // 当接收到消息时触发
 //   eventSource.onmessage = (event) => {
 //     notifications.value.push(event.data); // 将接收到的消息添加到通知列表
 //     console.log("Received event:", event.data);
 //   };
 //
 //   // 连接错误处理
 //   eventSource.onerror = (error) => {
 //     console.error("SSE Error:", error);
 //     eventSource.close();  // 出现错误时关闭连接
 //   };
 // })


  // import { ref, onMounted } from 'vue';
  // import { getToken } from '@/utils/auth'; // 引入获取 token 的方法
  //
  // // 保存所有接收到的通知
  // const notifications = ref([]);
  //
  // // 当组件挂载时建立 SSE 连接
  // onMounted(() => {
  //   const token = getToken(); // 获取 token
  //   const eventSource = new EventSource(import.meta.env.VITE_APP_BASE_API + '/notification/sse/notifications', {
  //     headers: {
  //       'Authorization': 'Bearer ' + token, // 添加 Authorization header
  //     },
  //   });
  //
  //   // 接收到通知时的处理逻辑
  //   eventSource.onmessage = (event) => {
  //     notifications.value.push(event.data); // 接收到消息，添加到通知列表
  //     console.log('event=>', event);
  //     console.log('notifications=>', notifications.value);
  //   };
  //
  //   // 错误处理逻辑
  //   eventSource.onerror = (error) => {
  //     console.error('SSE Error:', error);
  //     eventSource.close(); // 出现错误时关闭连接
  //   };
  // });
  //
  // // 清除通知
  // const clearNotifications = () => {
  //   notifications.value = [];
  // };
</script>

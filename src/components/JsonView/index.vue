<!--json格式组件-->
<template>
  <!--<json-viewer :value="jsonData" copyable boxed sort />-->
  <json-viewer :value="jsonData"  boxed sort />
</template>

<script setup>
import { reactive, ref } from "vue";
// let obj = {
//   name: "qiu",//字符串
//   age: 18,//数组
//   isMan:false,//布尔值
//   date:new Date(),
//   fn:()=>{},
//   arr:[1,2,5]
// };
let obj = defineProps(["jsonData"])
// console.log("jsonData=>",obj.jsonData)
const jsonData = reactive(obj);

// const strData = ref("http://www.baidu.com");
</script>

<style></style>

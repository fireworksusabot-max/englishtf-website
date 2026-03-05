<template>
  <div>
    <el-row>
      <el-col :span="8">
        <el-select v-model="word" clearable placeholder="选择要翻译的单词">
          <el-option  v-for="(item, index) in selectOptionList" :label="item.label" :value="item.value" />
        </el-select>
      </el-col>
      <el-col :span="8"><el-button type="primary" @click="onSearch(word)">搜索</el-button></el-col>
    </el-row>

    <el-row v-for="(item1, index1) in wordList" :key="index1">
      <el-col :span="24">
        <!--1.单词title-->
        <el-row><el-col :span="4">{{extractBeforeColon(item1.meta.id)}}</el-col><el-col :span="20">{{item1.fl}}</el-col></el-row>
        <!--2.解释-->
        <el-row v-for="(item2,index2) in item1.shortdef" :key="index2">
          <el-col :span="24">{{item2}}</el-col>
        </el-row>
        <!--3.短语-->
        <el-row v-for="(item2, index2) in item1.meta.stems" :key="index2">
          <el-col :span="24">{{item2}}</el-col>
        </el-row>
        <!--4.例句-->
        <el-row v-if="item1.quotes" v-for="(item, index) in item1.quotes">
          <el-col :span="24">
            <el-card>
              <el-row>{{ item.t }}</el-row>
              <el-row>
                {{ item.aq.auth }},{{ item.aq.source }},{{ item.aq.aqdate }}
              </el-row>
            </el-card>
          </el-col>
        </el-row>
      </el-col>
      <el-divider/>
    </el-row>
  </div>
</template>

<script setup>
import {getTranslateArticleWordList} from "../../api/article/translateArticleWord.js";

const word = ref('initiative')
const wordList = ref([])
const selectOptionList = ref([
  {label: 'initiative', value: 'initiative'},
  {label: 'apple', value: 'apple'},
  {label: 'happy', value: 'happy'},
  {label: 'word', value: 'word'},
])

// 使用正则表达式提取 ':' 前的部分
function extractBeforeColon(str) {
  const match = str.match(/^(.*?):/);
  return match ? match[1] : str; // 如果匹配成功，返回 ':' 前的部分；否则返回原始字符串
}

function onSearch(word) {
  getTranslateArray(word)
}

function getTranslateArray(word) {
  getTranslateArticleWordList(word).then(res => {
    console.log(res.data)
    wordList.value = res.data
  })
}



onMounted(() => {

})
</script>

<style scoped>


</style>

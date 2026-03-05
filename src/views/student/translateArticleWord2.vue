<!--单词下拉框，单词重新布局-->
<template>
  <div>
    <el-row v-for="(item1, index1) in wordList" :key="index1">
      <el-col :span="24">
        <!--1.单词title-->
        <el-row><el-col :span="4">{{(item1.meta.id)}}</el-col><el-col :span="20">{{item1.fl}}</el-col></el-row>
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



  <el-divider/>
  <div>
    <el-row>
      <el-col :span="8">
        <el-select v-model="word" clearable placeholder="选择要翻译的单词">
          <el-option  v-for="(item, index) in selectOptionList" :label="item.label" :value="item.value" />
        </el-select>
      </el-col>
      <el-col :span="8"><el-button type="primary" @click="onSearch(word)">搜索</el-button></el-col>
    </el-row>

    <!-- 1.单词词性1 -->
    <div v-if="jsonTitle1">
      <!-- 1.1、标题 -->
      <h2>
        <el-row>
          <el-col :span="5">{{ jsonTitle1.meta.id }}</el-col>
          <el-col :span="5">{{ jsonTitle1.fl }}</el-col>
        </el-row>
      </h2>
      <!-- 1.2、音标 -->
      <el-row>
        <el-col :span="5">{{ jsonTitle1.hwi.hw }}</el-col>
        <el-col v-for="(item, index) in jsonTitle1.hwi.prs" :span="5">{{ item.mw }}</el-col>
      </el-row>
      <!-- 1.3、例句 -->
      <el-row v-for="(item1, index1) in jsonTitle1.def">
        <el-col :span="24">
          <el-row v-for="(item2, index2) in item1.sseq">
            <el-col v-for="(item3, index) in item2" :span="24">
              <el-row>
                <el-col :span="2">{{ item3[1].sn }}</el-col>
                <el-col :span="22">
                  <el-row v-for="(item4, index) in item3[1].dt" :key="index">
                    {{ item4[0] }}——{{ item4[1] }}
                  </el-row>
                </el-col>
              </el-row>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
    </div>

    <el-divider/>

    <!-- 2.单词词性2 -->
    <div v-if="jsonTitle2">
      <h2>
        <el-row>
          <el-col :span="5">{{ jsonTitle2.hwi.hw }}</el-col>
          <el-col :span="5">{{ jsonTitle2.fl }}</el-col>
        </el-row>
      </h2>
      <el-row>
        <el-col v-for="(item, index) in jsonTitle2.hwi.prs" :span="5">{{ item.mw }}</el-col>
      </el-row>
      <el-row v-for="(item, index) in jsonTitle2.shortdef">
        {{ index }}:{{ item }}
      </el-row>
    </div>

    <el-divider/>

    <!-- 3.短语 -->
    <h2>Phrases</h2>
    <el-row>
      <el-col v-for="(item, index) in jsonTitle1.dros" :span="24">
        <el-row>{{ item.drp }}</el-row>
        <el-row v-for="(item1, index1) in item.def">
          <el-col :span="24">
            <el-row v-for="(item2, index2) in item1.sseq">
              <el-col v-for="(item3, index3) in item2" :span="24">
                <el-card>
                  <el-row v-for="(item4, index4) in item3[1].dt" :key="index4">
                    {{ item4[0] }}——{{ item4[1] }}
                  </el-row>
                </el-card>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </el-col>
    </el-row>

    <el-divider/>

    <!-- 4.例句 -->
    <h2>Examples of initiative in a Sentence</h2>
    <el-row>
      <el-col :span="5"><h2>{{ jsonTitle1.meta.id }}</h2></el-col>
      <el-col :span="5"><h2>{{ jsonTitle1.fl }}</h2></el-col>
    </el-row>
    <el-row v-for="(item, index) in jsonTitle1.quotes">
      <el-col :span="24">
        <el-card>
          <el-row>{{ item.t }}</el-row>
          <el-row>
            {{ item.aq.auth }},{{ item.aq.source }},{{ item.aq.aqdate }}
          </el-row>
        </el-card>
      </el-col>
    </el-row>

    <el-divider/>

    <el-row>
      <el-col :span="5"><h2>{{ jsonTitle2.hwi.hw }}</h2></el-col>
      <el-col :span="5"><h2>{{ jsonTitle2.fl }}</h2></el-col>
    </el-row>
    <el-row v-for="(item1, index1) in jsonTitle2.def">
      <el-col :span="24">
        <el-row v-for="(item2, index2) in item1.sseq">
          <el-col v-for="(item3, index) in item2" :span="24">
            <el-row>
              <el-col :span="24">
                <el-row v-for="(item4, index) in item3[1].dt" :key="index">
                  <el-col :span="24">
                    <el-card>
                      {{ item4[0] }}——{{ item4[1] }}
                    </el-card>
                  </el-col>
                </el-row>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </el-col>
    </el-row>

    <div v-if="jsonTitle3">
      <el-row>
        <el-col :span="5"><h2>{{ jsonTitle3.hwi.hw }}</h2></el-col>
        <el-col :span="5"><h2>{{ jsonTitle3.fl }}</h2></el-col>
      </el-row>
      <el-row v-for="(item1, index1) in jsonTitle3.def">
        <el-col :span="24">
          <el-row v-for="(item2, index2) in item1.sseq">
            <el-col v-for="(item3, index) in item2" :span="24">
              <el-row>
                <el-col :span="24">
                  <el-row v-for="(item4, index) in item3[1].dt" :key="index">
                    <el-col :span="24">
                      <el-row v-for="(item5, index) in item4[1]" v-if="Array.isArray(item4[1])">
                        <el-col :span="24">
                          <el-card>
                            {{ item4[0] }}-{{ item5 }}
                          </el-card>
                        </el-col>
                      </el-row>
                      <el-row v-else>
                        <el-col :span="24">
                          <el-card>
                            {{ item4[0] }}-{{ item4[1] }}
                          </el-card>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                </el-col>
              </el-row>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
    </div>
  </div>
</template>


<script setup>
import {getTranslateArticleWord, getTranslateArticleWordList} from "../../api/article/translateArticleWord.js";

const wordList = ref([])
const jsonWord = ref()
const jsonWord2 = ref()
const jsonWord3 = ref()
const jsonTitle1 = ref({
  meta: {
    id: '',      // 单词
    stems: []    // 词根
  },
  fl: null,      // 词性
  hwi: {
    hw: '',     //  单词
    prs: []     //  音节
  },
  shortdef: [], // 短定义
  def: [],      //  短语
  dros: [],     //  词组
  quotes: []   //  例句
});

const jsonTitle2 = ref({
  hwi: {
    hw: ''       //  单词
  },
  fl: null,     //  词性
  shortdef: [], // 短定义
  def: [],      //  短语
  quotes: [],   //  例句
  hom: null
});

const jsonTitle3 = ref({
  hwi: {
    hw: null     //  单词
  },
  fl: null,     // 词性
  shortdef: [], // 短定义
  def: [],      // 短语
  meta: {},
  hom: null
});
const word = ref('initiative')
const selectOptionList = ref([
  {label: 'initiative', value: 'initiative'},
  {label: 'apple', value: 'apple'},
  {label: 'happy', value: 'happy'},
  {label: 'word', value: 'word'},
])

function onSearch(word) {
  getTranslateArray(word)
}
function getTranslateArray(word) {
  getTranslateArticleWordList(word).then(res => {
    console.log(res.data)
    wordList.value = res.data
    formateData1(res.data[0])
    formateData2(res.data[1])
    formateData3(res.data[2])
  })
}

function formateData1(data) {
  jsonWord.value = data
  // console.log(jsonWord.value)
  jsonTitle1.value.meta = jsonWord.value.meta
  jsonTitle1.value.fl = jsonWord.value.fl
  jsonTitle1.value.def = jsonWord.value.def
  jsonTitle1.value.dros = jsonWord.value.dros
  jsonTitle1.value.quotes = jsonWord.value.quotes
  jsonTitle1.value.hwi = jsonWord.value.hwi
  jsonTitle1.value.hom = jsonWord.value.hom
  jsonTitle1.value.shortdef = jsonWord.value.shortdef
}
function formateData2(data) {
  jsonWord2.value = data
  jsonTitle2.value.meta = jsonWord2.value.meta
  jsonTitle2.value.fl = jsonWord2.value.fl
  jsonTitle2.value.def = jsonWord2.value.def
  jsonTitle2.value.hwi = jsonWord2.value.hwi
  jsonTitle2.value.hom = jsonWord2.value.hom
  jsonTitle2.value.shortdef = jsonWord2.value.shortdef
}
function formateData3(data) {
  jsonWord3.value = data

  jsonTitle3.value.meta = jsonWord3.value.meta
  jsonTitle3.value.def = jsonWord3.value.def
  jsonTitle3.value.fl = jsonWord3.value.fl
  jsonTitle3.value.hwi = jsonWord3.value.hwi
  jsonTitle3.value.hom = jsonWord3.value.hom
  jsonTitle3.value.shortdef = jsonWord3.value.shortdef
}
function getTranslation1(word) {
  getTranslateArticleWord(word).then(res => {
    // console.log(res.data)
    jsonWord.value = res.data

    jsonTitle1.value.meta = jsonWord.value.meta
    jsonTitle1.value.fl = jsonWord.value.fl
    jsonTitle1.value.def = jsonWord.value.def
    jsonTitle1.value.dros = jsonWord.value.dros
    jsonTitle1.value.quotes = jsonWord.value.quotes
    jsonTitle1.value.hwi = jsonWord.value.hwi
    jsonTitle1.value.hom = jsonWord.value.hom
    jsonTitle1.value.shortdef = jsonWord.value.shortdef
    // console.log(jsonTitle1.value.prs)
  })
}

function getTranslation2(word) {
  getTranslateArticleWord(word).then(res => {
    // console.log(res.data)
    jsonWord2.value = res.data

    jsonTitle2.value.meta = jsonWord2.value.meta
    jsonTitle2.value.fl = jsonWord2.value.fl
    jsonTitle2.value.def = jsonWord2.value.def
    jsonTitle2.value.hwi = jsonWord2.value.hwi
    jsonTitle2.value.hom = jsonWord2.value.hom
    jsonTitle2.value.shortdef = jsonWord2.value.shortdef
  })
}

function getTranslation3(word) {
  getTranslateArticleWord(word).then(res => {
    // console.log(res.data)
    jsonWord3.value = res.data

    jsonTitle3.value.meta = jsonWord3.value.meta
    jsonTitle3.value.def = jsonWord3.value.def
    jsonTitle3.value.fl = jsonWord3.value.fl
    jsonTitle3.value.hwi = jsonWord3.value.hwi
    jsonTitle3.value.hom = jsonWord3.value.hom
    jsonTitle3.value.shortdef = jsonWord3.value.shortdef
  })
}

onMounted(() => {
  // getTranslateArray("0")
  // getTranslation1("1")
  // getTranslation2("2")
  // getTranslation3("3")
})
</script>

<style scoped>


</style>

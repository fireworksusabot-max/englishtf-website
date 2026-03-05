<!--生词翻译组件-->
<template>
  <div style="width: 100%; height: 100%">
    <!--<el-row :gutter="2">-->
    <!--  <el-col :span="18">-->
    <!--    <el-input v-model="word" clearable></el-input>-->
    <!--    &lt;!&ndash;<el-select v-model="word" clearable placeholder="选择要翻译的单词">&ndash;&gt;-->
    <!--    &lt;!&ndash;  <el-option  v-for="(item, index) in selectOptionList" :label="item.label" :value="item.value" />&ndash;&gt;-->
    <!--    &lt;!&ndash;</el-select>&ndash;&gt;-->
    <!--  </el-col>-->
    <!--  <el-col :span="2"><el-button type="primary" @click="onSearch(word)">TRANSLATE</el-button></el-col>-->
    <!--</el-row>-->
    <div v-if="baiduTranslateResult">
      <h3>解释:</h3>
      <p style="font-size: 12px">{{ baiduTranslateResult }}</p>
    </div>
    <div v-else-if="MerriamWebsterUrl">
      <el-row>
        <el-col :span="24">字典内容来源:</el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <a :href="MerriamWebsterUrl" class="my-url-link" target="_blank">{{ MerriamWebsterUrl }}</a>
        </el-col>
      </el-row>
    </div>

    <el-row v-for="(item1, index1) in wordList" :key="index1">
      <el-col :span="24" class="my_list">
        <!--1.单词title-->
        <el-row class="title my_text">
          <el-col :span="14"><span class="title_word">{{ extractBeforeColon(item1.meta.id) }}</span></el-col>
          <el-col :span="10"><span class="title_fl">{{ item1.fl }}</span></el-col>
        </el-row>
        <!--2.解释-->
        <el-row v-if="item1.shortdef" class="explain my_text">
          <el-col :span="24">
            <el-row><h3 class="my-block-text">释义:</h3></el-row>
            <el-divider class="my_driver"/>
            <el-row v-for="(item2,index2) in item1.shortdef" :key="index2">
              <el-col :span="1"><span>{{ index2 + 1 }}.&nbsp;</span></el-col>
              <el-col :span="22"><span class="">{{ item2 }}</span></el-col>
            </el-row>
          </el-col>
        </el-row>
        <!--<el-divider class="my_driver"/>-->
        <!--3.短语-->
        <el-row v-if="item1.meta.stems" class="phrases">
          <el-col :span="24">
            <el-row><h3 class="my-block-text">短语:</h3></el-row>
            <el-divider class="my_driver"/>
            <el-row v-for="(item2, index2) in item1.meta.stems" :key="index2">
              <el-col :span="24">
                <div class="english-phrase">{{ item2 }}</div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
        <!--4.例句-->
        <el-row v-if="item1.quotes" class="sentences">
          <el-col :span="24">
            <el-row><h3 class="my-block-text">例句:</h3></el-row>
            <el-divider class="my_driver"/>
            <el-row v-for="(item, index) in item1.quotes" v-if="item1.quotes" class="sentence-row">
              <el-col :span="24" class="sentence">
                <div class="sentence-content">
                  <div class="vertical-line"></div>
                  <div class="text-content">
                    <el-row class="text_sentence_content">
                      <div class="english-text" v-html="formateText(item.t)"></div>
                    </el-row>

                    <el-row class="author_sentence_content">
                      — {{ item.aq.auth }},<span v-html="formateText(item.aq.source)"></span>,{{ item.aq.aqdate }}
                    </el-row>
                  </div>
                </div>
              </el-col>
            </el-row>

            <!--<el-row v-for="(item, index) in item1.quotes" v-if="item1.quotes">-->
            <!--  <el-col :span="24" class="sentence">-->
            <!--    <el-row>-->
            <!--      <el-col :span="1">|</el-col>-->
            <!--      <el-col :span="23">-->
            <!--        <el-row>{{ item.t }}</el-row>-->
            <!--        <el-row>-->
            <!--          — {{ item.aq.auth }},{{ item.aq.source }},{{ item.aq.aqdate }}-->
            <!--        </el-row>-->
            <!--      </el-col>-->
            <!--    </el-row>-->
            <!--  </el-col>-->
            <!--</el-row>-->
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <!--单词词库收藏夹弹窗-START-->
    <el-row>
      <el-dialog :style="isMobile?'width: 90%':'width:40%'" v-model="isOpenDictionary" append-to-body title="Select Dictionary" @close="onCollectClose">

        <!--单词-START-->
        <el-row>
          <el-form :model="collectWordForm" label-position="right" label-width="auto" :style="isMobile? 'width: 80vw':'width: 50vw'">
            <el-form-item label="单词:">
              <el-input v-model="collectWordForm.word" :disabled="true"/>
            </el-form-item>
            <el-form-item label="掌握程度:">
              <el-check-tag
                  v-for="(tag, index) in wordFamiliarityLevelTags"
                  :key="index"
                  :checked="(tag.value == collectWordForm.familiarityLevel)"
                  style="margin: 0 2px 0 2px"
                  @change="onTagChange(tag)">
                {{ tag.label }}
              </el-check-tag>
            </el-form-item>
          </el-form>
        </el-row>
        <!--单词-END-->

        <!--选中词库-START-->
        <el-form label-position="top" label-width="auto" :style="isMobile?'max-width: 80vw':'max-width: 50vw'">
          <el-form-item label="收藏词库:">
            <!--自定义词库列表-START-->
            <a-list
                :data-source="collectList"
                :loading="initLoading"
                class="demo-loadmore-list"
                item-layout="horizontal"
                style="width: 100%;"
            >
              <template #renderItem="{ item }">
                <a-list-item>
                  <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                    <!--收藏夹列表item-->
                    <a-list-item-meta>
                      <!--收藏夹名称-->
                      <template #title>
                        <span>{{ item.libraryName }}</span>
                      </template>
                      <!--收藏夹icon-->
                      <template #avatar>
                        <img src="@/assets/images/student/icon/collect_file.png" style="width: 25px">
                      </template>
                    </a-list-item-meta>
                    <!--收藏夹收藏label-->
                    <div class="item-right" data-v-090682e2="" data-v-2f646e9c="" @click="onClickLabel(item)">
                      <label class="checkbox-icon byte-checkbox__wrapper">
                        <span class="byte-checkbox__checkbox-inner">
                          <input :checked="item.isCollected" class="my-collect-checkbox byte-checkbox__original"
                                 type="checkbox">
                        </span>
                      </label>
                    </div>
                  </a-skeleton>
                </a-list-item>
              </template>
            </a-list>
            <!--自定义词库列表-END-->
          </el-form-item>
        </el-form>
        <!--选中词库-END-->

        <el-divider style="margin: 4px"/>
        <div class="create_file_icon" @click="onNewDictionary">
          <PlusOutlined/>
          New Person Dictionary
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button :disabled="onCollectSaveDisabled" type="primary" @click="onCollectSave">Save</el-button>
            <el-button @click="onCollectClose">Close</el-button>
          </div>
        </template>
      </el-dialog>
    </el-row>
    <!--单词词库收藏夹弹窗-END-->

    <!-- 新建单词词库-START -->
    <el-dialog :style="isMobile?'width: 90%':'width:40%'" v-model="isOpenNewDictionary" append-to-body title="Create person dictionary"
               @close="onNewFileClose">
      <h3>Title</h3>
      <el-input v-model="NewFileTitle" placeholder="Please input title" size="large"></el-input>
      <template #footer>
        <div class="dialog-footer">
          <el-button :disabled="NewFileTitle===''" type="primary" @click="onNewFileSave">Save</el-button>
          <el-button @click="onNewFileClose">Close</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 新建单词词库-END -->
  </div>
</template>

<script setup>
import {useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints({
  mobile: 768,    // < 768px 视为移动端
  tablet: 992,   // 768-992 视为平板
  desktop: 1200   // > 992 视为PC
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px


import {getTranslateArticleWordList} from "@/api/article/translateArticleWord.js";
import {defineExpose, ref, watch} from 'vue';
import {ElMessage} from "element-plus";
import {
  addLibrary,
  getPersonLibraryList,
  getWordLibraryCollectList
} from "../../../api/collect/collectWord/libraryController.js";
import PlusOutlined from '@ant-design/icons-vue/lib/icons/PlusOutlined';
import {addCollectArticle} from "../../../api/collect/collectArticle/collectArticleController.js";
import {collectWordToLibrary} from "../../../api/collect/collectWord/wordController.js";

const initLoading = ref(true);
const isOpenDictionary = ref(false);
const isOpenNewDictionary = ref(false);
const NewFileTitle = ref("")
const collectList = ref([]);
const MerriamWebsterUrl = ref('')
const word = ref('')
const wordList = ref([])
const baiduTranslateResult = ref('')
const selectOptionList = ref([
  {label: 'initiative', value: 'initiative'},
  {label: 'apple', value: 'apple'},
  {label: 'happy', value: 'happy'},
  {label: 'word', value: 'word'},
])
const onCollectSaveDisabled = ref(true)
// 定义格式化收藏单词
const initCollectWord = ref({
  word: '',
  wordType: '',
  EnglishExplanation: "",
  ChineseExplanation: "",
  allExplanation: ""
})
// 收藏单词掌握程度
const wordFamiliarityLevelTags = ref([
  {id: 0, value: 0, label: "陌生"},
  {id: 1, value: 1, label: "掌握"},
  {id: 2, value: 2, label: "熟悉"},
])
// 收藏单词的form
const collectWordForm = ref({
  word: "",
  familiarityLevel: 0
})

/** 监听collectList数组里的flag值变化 */
watch(collectList, (newValue, oldValue) => {
  // 遍历 list 中的每个对象，检查是否有 flag 不是 false
  const hasNonFalseFlag = newValue.some(item => item.isCollected === true);
  // 更新 onCollectSaveDisabled 的值
  onCollectSaveDisabled.value = !hasNonFalseFlag;
}, {deep: true});

function initCollectWordForm() {
  collectWordForm.value = {
    word: "",
    familiarityLevel: 0,
  }
}


function initCloseAllDialog() {
  isOpenNewDictionary.value = false;
  isOpenDictionary.value = false;
  NewFileTitle.value = '';
}
// tag改变事件
function onTagChange(tag) {
  collectWordForm.value.familiarityLevel = tag.value
  console.log('改变tag=====')
  console.log(tag.value)
  console.log(collectWordForm.value.familiarityLevel)
}

// 使用正则表达式提取 ':' 前的部分
function extractBeforeColon(str) {
  const match = str.match(/^(.*?):/);
  return match ? match[1] : str; // 如果匹配成功，返回 ':' 前的部分；否则返回原始字符串
}

function onSearch(word) {
  getTranslateArray(word)
}

/** 翻译单词 */
function getTranslateArray(word) {
  clearTranslate()
  return getTranslateArticleWordList(word).then(res => {
    if (res.code === 200) {
      MerriamWebsterUrl.value = `https://www.merriam-webster.com/dictionary/${word}`
      wordList.value = res.data
      var firstWord = wordList.value[0];
      initCollectWord.value.word = extractBeforeColon(firstWord.meta.id);
      initCollectWord.value.wordType = firstWord.fl;
      initCollectWord.value.EnglishExplanation = firstWord.shortdef[0];
      initCollectWord.value.allExplanation = wordList.value;
    } else if (res.code === 2001) {
      baiduTranslateResult.value = res.data
    } else {
      ElMessage.error('翻译失败请联系管理员~')
    }
  })
}

/** 清空翻译 */
function clearTranslate() {
  MerriamWebsterUrl.value = ''
  baiduTranslateResult.value = ''
  wordList.value = []
}
// 初始化获取单词的收藏词库
function initGetWordLibraryCollectList() {
  let req = {
    word: initCollectWord.value.word
  }
  getWordLibraryCollectList(req).then(res => {
    if (res.code === 200) {
      collectList.value = res.data;
    }
  })
}

/** 收藏单词事件 */
async function onCollectWord() {
  await initGetWordLibraryCollectList()
  isOpenDictionary.value = true;
  initLoading.value = false;
  collectWordForm.value.word = initCollectWord.value.word
}

// 新建词库事件
function onNewDictionary() {
  // isOpenDictionary.value = false;
  isOpenNewDictionary.value = true;
}

/** 新建词库 */
function onNewFileSave() {
  let req = {
    libraryName: NewFileTitle.value
  }
  addLibrary(req).then(res => {
    if (res.code === 200) {
      ElMessage.success('New favorites is created successfully.');
      onCollectWord(); // 更新词库
      onNewFileClose();
    } else {
      ElMessage.error(res.msg);
    }
  })
}

/** 新建词库关闭事件 */
function onNewFileClose() {
  isOpenNewDictionary.value = false;
  isOpenDictionary.value = true;
  NewFileTitle.value = '';
}

/**
 * 点击具体收藏词库事件
 * @param item 收藏到具体词库的信息
 */
function onClickLabel(item) {
  const foundItem = collectList.value.find(obj => obj.libraryId === item.libraryId);
  if (foundItem) {
    foundItem.isCollected = !foundItem.isCollected;
  }
}

/** 收藏单词保存词库事件 */
function onCollectSave() {
  let libraryIds = collectList.value
      .filter(item => item.isCollected === true)
      .map(item => item.libraryId);
  if (libraryIds.length === 0) {
    onCollectSaveDisabled.value = true;
  } else {
    let req = {
      libraryIdList: libraryIds,
      word: initCollectWord.value.word,
      familiarityLevel: collectWordForm.value.familiarityLevel,
      wordType: initCollectWord.value.wordType,
      chineseAnnotation: "",
      englishAnnotation: JSON.stringify(initCollectWord.value.allExplanation)
    }
    // 收藏单词到多个词库
    collectWordToLibrary(req).then(res => {
      if (res.code === 200) {
        ElMessage.success("单词已成功保存到词库");
      }
    }).catch(error => {
      // ElMessage.error("保存失败，请稍后重试");
      // console.error(error);
    })
        .finally(() => {
          // 无论成功还是失败，都恢复按钮状态
          onCollectSaveDisabled.value = false;
          initGetWordLibraryCollectList()
          onCollectClose()
        });

  }
}

// 取消收藏事件
function onCollectClose() {
  initCollectWordForm();
  isOpenNewDictionary.value = false;
  isOpenDictionary.value = false;
  NewFileTitle.value = '';
}

// 格式化文本
function formateText(text) {
  // 处理 {qword} 标签  =>  加粗斜体
  text = text.replace(/{qword}(.*?){\/qword}/g, (match, p1) => {
    return `<strong><em>${p1}</em></strong>`;
  });

  // 处理 {it} 标签   =>  斜体
  text = text.replace(/{it}(.*?){\/it}/g, (match, p1) => {
    return `<em>${p1}</em>`;
  });

  return text;

}

// 格式化斜体文本


defineExpose({getTranslateArray, clearTranslate, onCollectWord})
onMounted(() => {

})
</script>

<style lang="scss" scoped>
// 链接
.my-url-link {
  color: #136d93; /* 设置链接颜色为蓝色 */
  text-decoration: underline; /* 添加下划线以表明这是一个链接 */
  cursor: pointer; /* 鼠标悬停时显示为指针 */
  //white-space: nowrap; /* 禁止换行 */
}

// 加粗字体
.my-block-text {
  font-weight: bold;
}

.my_list {
  margin-top: 10px;
  margin-bottom: 10px;
}

.my_driver {
  margin-top: 0px;
  margin-bottom: 8px;
  padding: 0;
}

.my_text {
  display: flex;
  justify-content: center;
  align-items: center; /*垂直居中*/
}

.my_card {
  margin: 0;
  padding: 0;
}

:deep(.el-card__body) {
  padding: 0px !important;
}

// 英文文本
.english-text {
  font-family: 'Arial', sans-serif; /* 使用适合英文的字体 */
  line-height: 1.5; /* 调整行高 */
  letter-spacing: 0.2px; /* 轻微增加字母间距，提高可读性 */
}

.english-phrase {
  font-family: 'Georgia', 'Times New Roman', serif; /* 使用衬线字体，适合阅读 */
  font-size: 16px; /* 适中的字体大小 */
  line-height: 1.5; /* 行高设置为字体大小的1.5倍 */
  color: #333; /* 深灰色文字，不要太黑以减少视觉疲劳 */
  letter-spacing: 0.3px; /* 轻微增加字母间距 */
  word-spacing: 1px; /* 适当增加单词间距 */
  text-align: left; /* 左对齐文本 */
  max-width: 700px; /* 限制最大宽度，提高长句的可读性 */
  //margin: 0 auto; /* 如果需要居中显示 */
  //padding: 0px 0; /* 上下添加一些内边距 */
}

/* 如果短语中有强调的部分 */
.english-phrase em {
  font-style: italic;
}

.english-phrase strong {
  font-weight: 600; /* 使用稍微轻一点的粗体 */
}

/* 如果有多个短语，可以为它们之间添加间距 */
.english-phrase + .english-phrase {
  margin-top: 20px;
}

/* 响应式设计：在小屏幕上调整字体大小 */
@media (max-width: 768px) {
  .english-phrase {
    font-size: 16px;
    line-height: 1.4;
  }
}

/*1.单词title*/
.title {
  // 源单词
  .title_word {
    font-size: 1.8rem;
    font-weight: bold;
    color: #333;
  }

  .title_fl {
    font-size: 1.2rem;
    color: #133F59;
  }
}

// 2.释义
.explain {
  margin-top: 10px;
  //
  .index_num {

  }
}

// 3.短语
.phrases {
  margin-top: 10px;
}

// 4.例句
.sentences {
  margin-top: 10px;

  .sentence-row {
    margin-bottom: 20px; /* 根据需要调整间距 */
  }

  .sentence {
    display: flex;
  }

  .sentence-content {
    display: flex;
    width: 100%;
  }

  .vertical-line {
    width: 0%; /* 相当于 span="1" */
    display: flex;
    align-items: stretch;
    justify-content: center;
    border-right: 2px solid #e0e0e0; /* 使用边框代替文本 */
  }

  .text-content {
    //width: 95.833%; /* 相当于 span="23" */
    padding-left: 10px; /* 为了美观，可以根据需要调整 */
    // 段子的详细内容
    .text_sentence_content {
      margin-bottom: 5px;

    }

    // 段子的作者
    .author_sentence_content {
      font-size: 14px;
      color: #a1a1a1;
    }
  }

  .sentence {
    margin: 5px 0 5px 0;
  }
}

// 创建新的收藏夹
.create_file_icon {
  cursor: pointer;
  color: #3A90FF;
}
</style>

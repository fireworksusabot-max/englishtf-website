<template>
  <div class="common-layout">
    <el-container>
      <el-header>
        <Header/>
      </el-header>
      <!--文章头部-->
      <div>
        <div>
          <TTS ref="ttsRef" @cancelListen="cancelListen" @onListen="onListen"/>
        </div>
        <!--文章标题-->
        <el-row>
          <el-col :span="24">
            <a-card class="article_title_card">
              <el-row justify="center">
                <el-col :span="12">
                  <div class="article_title_type">Action</div>
                  <span class="article_title_title">{{articleInfo.articleTitle}}</span>
                </el-col>
              </el-row>
              <!--下拉框-->
              <el-row>
                <el-col :span="24" class="text-center">
                  <el-dropdown split-button type="primary" @command="(command)=>{handleCommand(command)}">
                    {{dropdownTitle}}
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item command="Original">Original</el-dropdown-item>
                        <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                          {{item.label}}
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </el-col>
              </el-row>
            </a-card>
          </el-col>
        </el-row>
      </div>
      <el-main>
        <el-row :gutter="25" class="row-bg">
          <el-col :span="4" style="padding: 0">
            <div class="css-1ymsqxp">
              <div data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onArticleCollect">
                  <img v-if="isArticleCollect" class="icon_img" src="@/assets/images/student/icon/acti_collect.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/tran_collect.png"/>
                </button>
              </div>
              <div data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button" @click="onListen">
                  <img v-if="isArticleListen" class="icon_img" src="@/assets/images/student/icon/acti_listen.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/tran_listen.png"/>
                </button>
              </div>
              <!--<div data-tracker-format="Article" data-tracker-model="Content">-->
              <!--  <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"-->
              <!--          @click="onArticleShare">-->
              <!--    <img class="icon_img" src="@/assets/images/student/icon/share.png"/>-->
              <!--  </button>-->
              <!--  <div v-if="isArticleShare" style="width: 200px">-->
              <!--    <ul>-->
              <!--      <li>-->
              <!--        <div class="ttp-interact-item" role="menuitem" tabindex="-1">-->
              <!--          <img src="src/assets/images/student/icon/link.png" style="width: 25px;"/> 复制链接-->
              <!--        </div>-->
              <!--      </li>-->
              <!--      <li>-->
              <!--        <div class="ttp-interact-wx-wrapper">-->
              <!--          <div aria-label="微信扫码分享" class="ttp-interact-item wx icon-wx" role="menuitem" tabindex="-1">-->
              <!--            <el-row>-->
              <!--              <el-col :span="3">-->
              <!--                <img src="src/assets/images/student/icon/wechat.png" style="width: 25px;"/>-->
              <!--              </el-col>-->
              <!--              <el-col :span="18">-->
              <!--                <a-qrcode :value="qrcodeText" size="60"/>-->
              <!--              </el-col>-->
              <!--            </el-row>-->
              <!--          </div>-->
              <!--        </div>-->
              <!--      </li>-->
              <!--    </ul>-->
              <!--  </div>-->
              <!--</div>-->
            </div>
          </el-col>
          <el-col :span="12">
            <TranslateSelection @update:translateText="handleSelectedText">
              <div v-html="articleValue"></div>
              <!--<div >{{articleValue}}</div>-->
            </TranslateSelection>
          </el-col>

          <el-col :span="8">
            <el-card class="article_right_fix">
              <a-comment>
                <template v-if="translateResult" #actions>
                  <span key="comment-basic-dislike">
                    <a-tooltip title="Dislike">
                      <img src="@/assets/images/student/icon/tran_copy.png" style="width: 30px;width: 30px"/>
                    </a-tooltip>
                  </span>
                  <span key="comment-basic-reply-to" @click="onTranCollect">
                     <a-tooltip title="Dislike">
                      <img v-if="isTranCollect" src="@/assets/images/student/icon/acti_collect.png"
                           style="width: 25px;width: 25px"/>
                      <img v-else src="@/assets/images/student/icon/tran_collect.png" style="width: 25px;width: 25px"/>
                    </a-tooltip>
                  </span>
                </template>
                <!--<template #author><a>Han Solo</a></template>-->
                <!--翻译文本-->
                <!--翻译文本-->
                <template #content>
                  <span style="border-bottom: 1px solid #C8C9CC;width: 210px;display: inline-block;">{{
                      translateText
                    }}</span>
                  <el-button class="article_right_btn" size="small" type="primary" @click="onTranslate">查询</el-button>
                  <el-button class="article_right_btn" size="small" @click="onClear">清空</el-button>
                </template>
              </a-comment>
              <el-divider v-if="translateResult" style="margin-top: 0"/>
              <div v-if="translateResult">
                <h3>解释:</h3>
                <p style="font-size: 12px">{{ translateResult }}</p>
              </div>
            </el-card>
          </el-col>
        </el-row>
        <!--收藏夹收藏弹窗-->
        <el-dialog v-model="isOpenFavorites" append-to-body title="Select Favorites" @close="onCollectClose">
          <a-list
              :data-source="collectList"
              :loading="initLoading"
              class="demo-loadmore-list"
              item-layout="horizontal"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                  <!--收藏夹列表item-->
                  <a-list-item-meta>
                    <!--收藏夹名称-->
                    <template #title>
                      <span>{{ item.collectArticleFileGroupName }}</span>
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
                        <input :checked="item.flag" class="byte-checkbox__original" type="checkbox">
                        <!--<span class="byte-checkbox__checkbox"></span>-->
                      </span>
                    </label>
                  </div>
                </a-skeleton>
              </a-list-item>
            </template>
          </a-list>
          <el-divider style="margin: 4px"/>
          <div class="create_file_icon" @click="onNewFile">
            <PlusOutlined/>
            New Favorites
          </div>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="onCollectSaveDisabled" type="primary" @click="onCollectSave">Save</el-button>
              <el-button @click="onCollectClose">Close</el-button>
            </div>
          </template>
        </el-dialog>

        <!-- 新建收藏夹 -->
        <el-dialog v-model="isOpenNewFile" append-to-body title="Favorites folder information" @close="onNewFileClose">
          <h3>Title</h3>
          <el-input v-model="NewFileTitle" placeholder="Please input title" size="large"></el-input>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="NewFileTitle===''" type="primary" @click="onNewFileSave">Save</el-button>
              <el-button @click="onNewFileClose">Close</el-button>
            </div>
          </template>
        </el-dialog>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import {getArchaeologyByOne} from "@/api/smithsonianmag/archaeology";
import {ref, watch, defineExpose} from "vue";
import useUserStore from '@/store/modules/user';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import {useRoute} from 'vue-router'
import {storeToRefs} from "pinia";
import useArticleInfoStore from "@/store/modules/articleInfo.js";
import {ElMessage, ElMessageBox} from "element-plus";
import TranslateSelection from '@/components/TranslateSelection.vue';
import TTS from '@/components/TTS.vue';
import Header from "@/layout/student/Header.vue";
import PlusOutlined from '@ant-design/icons-vue/lib/icons/PlusOutlined';
import {getCollectArticleFileGroup} from '@/api/collect/collectArticle/collectArticleGroupController';
import {listTranslateArticle} from "../../../api/article/translateArticle.js";
import {addCollectArticleFileGroup} from "../../../api/collect/collectArticle/collectArticleGroupController.js";
import {
  addCollectArticle,
  getArticleFileGroupListByArticleIdUsingGet, removeCollectGroupByCollectArticleId
} from "../../../api/collect/collectArticle/collectArticleController.js";
import {wordTranslate} from "../../../api/wordTranslate/wordTranslate.js";
import MyTranslateArticleWord from './MyTranslateArticleWord.vue';


const translateTypeList = ref([
  {label: 'Hard', value: '3'},
  {label: 'Medium', value: '2'},
  {label: 'Easy', value: '1'}
])
const userStore = useUserStore();
const route = useRoute();
const articleInfoStore = useArticleInfoStore();
const {articleInfo} = storeToRefs(articleInfoStore);
dayjs.extend(relativeTime);
const action = ref();
const qrcodeText = ref();                     // 分享二维码内容
const isArticleCollect = ref(false);    // 文章收藏状态
const isArticleListen = ref(false);     // 文章朗诵状态
const isArticleShare = ref(false);      // 文章分享状态
const isTranListen = ref(false);        // 单词朗诵状态
const isTranCollect = ref(false);       // 单词收藏状态
const snexplores = ref("");             // 新闻数据
const articleValue = ref({});           // 新闻数据
const ttsRef = ref(null)
const translateResult = ref()
const NewFileTitle = ref('')           // 新建收藏夹名称
const isOpenFavorites = ref(false)     // 是否打开收藏夹弹窗
const isOpenNewFile = ref(false)       // 是否打开新建文件夹弹窗
const initLoading = ref(true);
const loading = ref(false);
const collectList = ref([]);            // 收藏夹组列表
const collectArticleFileGroupParam = ref({
  'collectArticleFileGroupId': '',
  'collectArticleFileGroupName': '',
});
const collectedList = ref([]);             // 被选中的收藏列表
const onCollectSaveDisabled = ref(true);   // 收藏Save显隐按纽
const translateText = ref('');             // 翻译文本
const overViewValue = ref();
const dropdownTitle = ref('Original');          // 下拉框Title

/** 查询收藏夹组 */
function selectCollectArticleFileGroup(param) {
  getCollectArticleFileGroup(param).then(res => {
    if (res.code === 200) {
      collectList.value = res.data
    }
  })
}
/** 收藏夹icon显隐状态 */
function initCollectIconStatus() {
  console.log('initCollectIconStatus',collectList.value)
  isArticleCollect.value = collectList.value.some(item => item.flag === true);
}

/** 首次获取收藏夹组 */
function initCollectArticleFileGroup(id) {
  getArticleFileGroupListByArticleIdUsingGet(id).then(res => {
    if (res.code === 200) {
      // console.log('首次获取收藏夹组',res.data)
      initLoading.value = false;
      collectList.value = res.data;
      initCollectIconStatus();
    }
  })
}

/** 通过收藏文章ID，取消所有的收藏组 */
function deleteCollectGroupByCollectArticleId(articleId) {
  removeCollectGroupByCollectArticleId(articleId).then(res=>{
    if (res.code === 200) {
      ElMessage.success('Successfully uncollect!')
      initCollectArticleFileGroup(articleInfo.value.articleId)
    }else {
      ElMessage.error('Uncollect on failure!')
    }
  })
}
/**
 * 点击具体收藏文件夹事件
 * @param item 收藏到具体收藏夹的信息
 */
function onClickLabel(item) {
  const foundItem = collectList.value.find(obj => obj.collectArticleFileGroupId === item.collectArticleFileGroupId);
  if (foundItem) {
    foundItem.flag = !foundItem.flag;
  }
}

/** 监听collectList数组里的flag值变化 */
watch(collectList, (newValue, oldValue) => {
  // 遍历 list 中的每个对象，检查是否有 flag 不是 false
  const hasNonFalseFlag = newValue.some(item => item.flag === true);
  // 更新 onCollectSaveDisabled 的值
  onCollectSaveDisabled.value = !hasNonFalseFlag;
}, {deep: true});

/** 新建收藏文件夹事件 */
function onNewFile() {
  isOpenFavorites.value = false;
  isOpenNewFile.value = true;
}

/** 收藏文章保存事件 */
function onCollectSave() {
  let collectGroudIds = collectList.value
      .filter(item => item.flag === true)
      .map(item => item.collectArticleFileGroupId);
  let collectArticleAddReq = {
    articleId: articleInfo.value.articleId,
    collectArticleFileGroupIds: collectGroudIds
  }
  addCollectArticle(collectArticleAddReq).then(res=>{
    if(res.code === 200){
      ElMessage.success(res.msg);
      isOpenFavorites.value = false;
      initCollectArticleFileGroup(articleInfo.value.articleId)
    }
  })
}

/** 收藏文章关闭事件 */
function onCollectClose() {
  isOpenFavorites.value = false;
}

/** 新建收藏文件夹保存事件 */
function onNewFileSave() {
  let req = {
    collectArticleFileGroupName: NewFileTitle.value
  }
  addCollectArticleFileGroup(req).then(res=>{
    if (res.code === 200) {
      ElMessage.success('New favorites is created successfully.');
      initCollectArticleFileGroup(articleInfo.value.articleId)
      onNewFileClose();
    }else {
      ElMessage.error(res.msg);
    }
  })

}

/** 新建收藏文件夹关闭事件 */
function onNewFileClose() {
  isOpenFavorites.value = true;
  isOpenNewFile.value = false;
  NewFileTitle.value = '';
}

/** 收藏处理事件 */
function onArticleCollect() {
  if (!isArticleCollect.value) {
    // 收藏
    isOpenFavorites.value = true;
  } else {
    // 取消收藏
    deleteCollectGroupByCollectArticleId(articleInfo.value.articleId)
  }
}

const synth = window.speechSynthesis;
const msg = new SpeechSynthesisUtterance();
msg.lang = "en-US"
msg.rate = 1;        // 语速：1
msg.volume = 100;      // 声音音量：1
msg.pitch = 1;       // 音高：1
/** 语音开始 */
function handleSpeak(text) {
  const cleanText = text.replace(/<[^>]+>/g, ''); // 过滤掉所有 HTML 标签
  msg.text = cleanText; // 文字内容: 小朋友，你是否有很多问号
  msg.lang = "en-US";  // 使用的语言:中文->zh-CN
  msg.volume = 100;      // 声音音量：1
  msg.rate = 1;        // 语速：1
  msg.pitch = 1;       // 音高：1
  synth.speak(msg);    // 播放
}
/** 高亮文本 */
function highlightAndSpeak(text) {
  synth.cancel();
  const cleanText = text.replace(/<[^>]+>/g, ''); // 过滤掉所有 HTML 标签
  const words = cleanText.split(' ');
  let highlightedHtml = '';
  words.forEach(word => {
    highlightedHtml += `<span>${word}</span> `;
  });
  msg.text = cleanText; // 更新 msg.text 以便朗读纯文本
  synth.speak(msg); // 先朗读纯文本
  articleValue.value = text;
}
/** 朗读处理事件 */
function onListen() {
  isArticleListen.value = !isArticleListen.value;
  if (isArticleListen.value) {
    ttsRef.value.isShow = true;
    highlightAndSpeak(articleValue.value)
  } else {
    ttsRef.value.isShow = false;
    ttsRef.value.cancel();
  }
}

msg.onerror = (event) => {
  // 这里可以添加出错时的处理逻辑
  ElMessage.error('朗读异常，请换其他文章!')
  // console.log(event.error);
};

function cancelListen() {
  isArticleListen.value = false;
  ttsRef.value.cancel();
}

/** 分享处理事件*/
function onArticleShare() {
  isArticleShare.value = !isArticleShare.value;
}

/** 单词朗读 */
function onTranListen() {
  isTranListen.value = !isTranListen.value;
}

/** 单词收藏 */
function onTranCollect() {
  isTranCollect.value = !isTranCollect.value;
}

/** 翻译 */
const handleSelectedText = (text) => {
  translateText.value = text;
};


/** 查询Snexplore信息 */
function getSnexplores(req) {
  getArchaeologyByOne(req).then(res => {
    snexplores.value = res.data.content
    articleValue.value = res.data
  })
}


/** 概述请求 */
function getOverView(id, gptId) {
  let req = {
    articleId: id,
    gptId: gptId
  }
  listTranslateArticle(req).then(res=>{
    // console.log('翻译后的文本=>',res.rows[0].translateContent)
    if (res.code === 200  && res.rows.length > 0) {
      // overViewValue.value = res.rows[0].translateContent
      articleValue.value = res.rows[0].translateContent
    }else {
      ElMessage.warning('该文章未有概述信息!请联系管理员，添加概述信息')
      initArticle();
    }
  })
}

const handleCommand = (command) => {
  dropdownTitle.value = command.label
  switch (command) {
    case "Original": {
      dropdownTitle.value = 'Original'
      initArticle();
      break;
    }
    default: {
      console.log(articleInfo.value.articleId, command.value)
      getOverView(articleInfo.value.articleId, command.value)
      break;
    }
  }
}


/** 翻译 */
function onTranslate() {
  if (translateText == null ) {
    ElMessage.warning('请输入需要翻译的内容!')
  } else {
    wordTranslate(translateText.value.trim()).then(res => {
      translateResult.value = res.msg
      // console.log('wordTranslate=>',res)
//       if (res.code === 200) {
//         var resData = res.data.data;
// //         // 去掉 \n
// //         jsonString = jsonString.replace(/\n/g, '');
// //
// // // 将 \" 替换为 "
// //         jsonString = jsonString.replace(/\\"/g, '"');
//         if (resData[0].type === "sentence") {
//           translateResult.value = resData[0].translation.chinese;
//         }
//         // if (resData.)
//         // translateResult.value =
//       }
    })
  }

  // console.log(translateText.value)
}

/** 清空 */
function onClear() {
  translateText.value = ""
  translateResult.value = ''
}

function initArticle() {
  dropdownTitle.value = 'Original'
  articleValue.value = articleInfo.value.articleContent.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
}

onMounted(() => {
  initArticle();
  initCollectArticleFileGroup(articleInfo.value.articleId);
  // getOverView(articleInfo.value.articleId);
})
</script>
<style lang="scss" scoped>
.el-row {
  margin-bottom: 20px;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

.el-menu--horizontal.el-menu {
  border-bottom: 0px
}

.el-menu--horizontal > .el-menu-item.is-active {
  border-bottom: 0px;
}

.el-menu--horizontal > .el-sub-menu .el-sub-menu__title {
  height: 100%;
  border-bottom: 0px;
}

.demo-tabs > .el-tabs__content {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}

.demo-tabs > .el-tabs__content {
  padding: 0px;
  /*color: #6b778c; */
  font-size: 0px;
  font-weight: 0;
}

// 页眉_顶部栏_右侧_用户头像
.avatar-container {
  //margin-right: 40px;

  .avatar-wrapper {
    margin-top: 5px;
    position: relative;

    .user-avatar {
      cursor: pointer;
      width: 40px;
      height: 40px;
      border-radius: 10px;
    }

    i {
      cursor: pointer;
      position: absolute;
      right: -20px;
      top: 25px;
      font-size: 12px;
    }
  }
}

// 页眉_顶部栏_右侧_用户头像_下拉菜单
.right-menu-item {
  display: inline-block;
  padding: 0 8px;
  height: 100%;
  font-size: 18px;
  color: #5a5e66;
  vertical-align: text-bottom;

  &.hover-effect {
    cursor: pointer;
    transition: background 0.3s;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }
}

//文章标题
.article_title_card {
  background-color: #FEEAF9;
  width: 100vw;
  padding: 0px;
  margin: 0px;
}

//文章标题——类别
.article_title_type {
  font-size: 12px;
  font-weight: bold;
  color: #005587
}

//文章标题——标题
.article_title_title {
  width: 75vw;
  text-align: center;
  font-size: 45px;
  font-weight: bold
}

//文字标题——下拉框
.example-showcase .el-dropdown + .el-dropdown {
  margin-left: 15px;
}

.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: #0B1386;
  display: flex;
  align-items: center;
}

//文章标题——图片底部描述
.article_title_desc {
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: rgb(119, 118, 122);
  padding-top: 1.2rem;
}

//文章正文
.el-row {
  margin-bottom: 20px;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

//文章正文左侧
.css-19qm68o {
  position: fixed;
  top: 45vh;
  left: 0;
}

.css-1ymsqxp {
  -webkit-font-smoothing: antialiased;
  text-rendering: auto;
  --angelou-global-nav-height-1: 64px;
  --angelou-global-layout-bottom-offset-2: 0;
  --ck-border-radius: 4px;
  font-family: Circular, Helvetica, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.375rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  position: fixed;
  //top: 46px;
  top: 45vh;
  width: 64px;
  z-index: 10;

  .icon_img {
    height: 35px;
    margin: 5px 0 5px 0;
  }
}

.css-tq1y73-Su {
  cursor: pointer;
}


ul {
  list-style-type: none;
  border: 0.5px solid #EFEFEF;
}

.ttp-interact-item {

  position: relative;
  //padding-left: 52px;
  font-size: 14px;
  font-weight: 400;
  line-height: 40px;
  color: #222;
  cursor: pointer;
  outline: none;
}

//文章正文右侧
.article_right_fix {
  position: fixed;
  top: 25vh;
  right: 0;
  width: 25vw;
}

//文章正文右侧翻译按钮
.article_right_btn {
  float: right;
}

// 创建新的收藏夹
.create_file_icon {
  cursor: pointer;
  color: #3A90FF;
}
</style>

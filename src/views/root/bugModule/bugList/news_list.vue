<template>
  <div v-loading="listLoading" :element-loading-spinner="svg"
       class="app-container"
       element-loading-background="rgba(122, 122, 122, 0.8)"
       element-loading-svg-view-box="-10, -10, 50, 50"
       element-loading-text="Loading..."
       style="padding: 10px;min-height: 90vh">
    <div>typeName:<span style="font-weight: bold">{{ articleListInfo.typeName }}</span></div>
    <div>totalNum:<span style="font-weight: bold">{{ articleListInfo.total }}</span></div>
    <div>typeUrl:<a :href="articleListInfo.typeUrl" style="font-weight: bold; color: #409EFF"
                    target="_blank">{{ articleListInfo.typeUrl }}</a></div>
    <el-divider/>
    <div
        v-loading="listMainLoading"
        :element-loading-spinner="svg"
        element-loading-background="rgba(122, 122, 122, 0.8)"
        element-loading-svg-view-box="-10, -10, 50, 50"
        element-loading-text="Loading...">
      <el-card v-for="(item,index) in  articleListInfo.newsList" style="margin: 10px">
        <el-row :gutter="25">
          <el-col :span="3">
            <img :src="item.imgResult" style="width: 100%"/>
          </el-col>
          <el-col :span="21">
            <h3>{{ item.title }}</h3>
            <el-row>
              <el-col :span="22">
                <h4>{{ item.introduce }}</h4>
              </el-col>
              <el-col :span="2">
                <el-button type="primary" @click="handleClick(item)">查看详情</el-button>
              </el-col>
            </el-row>
            <h4 style="font-weight: bold;">{{ item.dateTime }}</h4>
          </el-col>
        </el-row>
      </el-card>
    </div>
  </div>
  <div>
    <el-pagination
        v-model:current-page="articleListInfo.pageNum"
        :page-size="articleListInfo.pageSize"
        :page-sizes="pageSizeArray"
        :total="articleListInfo.total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
  </div>
  <div>
    <!-- 添加或修改爬虫文章类型对话框 -->
    <el-dialog v-model="open" :before-close="elDialogCancel" :title="title" append-to-body style="min-height: 90vh"
               width="98vw">
      <div><span style="font-weight: bold">原文章URL:</span><a :href="articleUrl" style="color: #409EFF"
                                                            target="_blank">{{ articleUrl }}</a></div>
      <div style="padding: 10px">
        <el-tabs v-model="dialog_activeName" class="demo-tabs">
          <!--预览-->
          <el-tab-pane label="预览" name="预览">
            <el-row :gutter="100">
              <!--左半部分-->
              <el-col :span="12">
                <h3 style="text-align: center;color: #409EFF">翻译前</h3>
                <el-card
                    v-loading="transalteBeforeInfo"
                    :element-loading-spinner="svg"
                    element-loading-background="rgba(122, 122, 122, 0.8)"
                    element-loading-svg-view-box="-10, -10, 50, 50"
                    element-loading-text="Loading...">
                  <!--文章标题-->
                  <el-row v-if="!transalteBeforeInfo">
                    <el-col :span="24" class="article_title_card">
                      <el-row justify="center">
                        <el-col :span="12">
                          <div class="article_title_type">Action</div>
                          <span class="article_title_title">{{ article.article_title }}</span>
                        </el-col>
                      </el-row>
                      <!--下拉框-->
                      <el-row>
                        <el-col :span="24" class="text-center">
                          <el-dropdown split-button type="primary" @command="(command)=>{handleCommand(command)}">
                            MAX
                            <template #dropdown>
                              <el-dropdown-menu>
                                <el-dropdown-item command="Original">Original</el-dropdown-item>
                                <el-dropdown-item command="OverView">1300</el-dropdown-item>
                                <el-dropdown-item command="OverView">1100</el-dropdown-item>
                                <el-dropdown-item command="OverView">900</el-dropdown-item>
                                <el-dropdown-item command="OverView">600</el-dropdown-item>
                                <!--<el-dropdown-item command="300L">300L</el-dropdown-item>-->
                              </el-dropdown-menu>
                            </template>
                          </el-dropdown>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                  <div>
                    <!--<div>图片：</div>-->
                    <!--<div v-if="article.article_imgValue" v-html="article.article_imgValue"/>-->
                    <!--<div>标题：</div>-->
                    <!--<div v-if="article.article_title" v-html="article.article_title"/>-->
                    <!--<div>介绍：</div>-->
                    <!--<div v-if="article.article_introduct" v-html="article.article_introduct"/>-->
                    <!--<div>作者：</div>-->
                    <!--<div v-if="article.article_author" v-html="article.article_author"/>-->
                    <!--<div>内容：</div>-->
                    <div v-if="article.article_snexplores" v-html="article.article_snexplores"/>
                  </div>
                </el-card>
              </el-col>
              <!--右半部分-->
              <el-col :span="12">
                <el-row :gutter="20">
                  <el-col :span="12">
                    <h3 style="text-align: right;color: red;">正文翻译后</h3>
                  </el-col>
                  <el-col :span="12" style="">
                    <!--<el-button style="height: 100%;float: right;" type="primary" @click="transalteArticle(wordsValue)">-->
                    <!--  {{ wordsValue }}翻译-->
                    <!--</el-button>-->
                    <el-select v-model="wordsValue" :placeholder="placeholder"  style="width: 50%;margin-right:1vw;float: right">
                      <el-option v-for="(item,index) in translateTypeList"
                                 :key="index" :label="item.label"
                                 :value="item.value" @click="onClickTranslate(item)"/>
                    </el-select>
                  </el-col>

                </el-row>
                <el-card
                    v-loading="loading"
                    :element-loading-spinner="svg"
                    element-loading-background="rgba(122, 122, 122, 0.8)"
                    element-loading-svg-view-box="-10, -10, 50, 50"
                    element-loading-text="Loading...">
                  <!--文章标题-->
                  <el-row v-if="articleAfter.articleAfter_snexplores">
                    <el-col :span="24" class="article_title_card">
                      <el-row justify="center">
                        <el-col :span="12">
                          <div class="article_title_type">Action</div>
                          <span class="article_title_title">{{ article.article_title }}</span>
                        </el-col>
                      </el-row>
                      <!--下拉框-->
                      <el-row>
                        <el-col :span="24" class="text-center">
                          <el-dropdown split-button type="primary" @command="(command)=>{handleCommand(command)}">
                            MAX
                            <template #dropdown>
                              <el-dropdown-menu>
                                <el-dropdown-item command="Original">Original</el-dropdown-item>
                                <el-dropdown-item command="OverView">1300</el-dropdown-item>
                                <el-dropdown-item command="OverView">1100</el-dropdown-item>
                                <el-dropdown-item command="OverView">900</el-dropdown-item>
                                <el-dropdown-item command="OverView">600</el-dropdown-item>
                                <!--<el-dropdown-item command="300L">300L</el-dropdown-item>-->
                              </el-dropdown-menu>
                            </template>
                          </el-dropdown>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                  <div v-if="articleAfter.articleAfter_snexplores">

                    <!--<div>图片：</div>-->
                    <!--<div v-if="article_imgValue" v-html="article_imgValue"/>-->
                    <!--<div>标题：</div>-->
                    <!--<div v-if="article_title" v-html="article_title"/>-->
                    <!--<div>介绍：</div>-->
                    <!--<div v-if="article_introduct" v-html="article_introduct"/>-->
                    <!--<div>作者：</div>-->
                    <!--<div v-if="article_author" v-html="article_author"/>-->
                    <div v-html="articleAfter.articleAfter_snexplores"/>
                  </div>
                  <div v-else><h3 style="text-align: center">{{ NoDataValue }}</h3></div>
                </el-card>
              </el-col>
            </el-row>
          </el-tab-pane>

          <!--gpt翻译日志-->
          <el-tab-pane label="GPT背后请求逻辑日志" name="GPT背后请求逻辑日志">
            <el-card style="width: 100%;height: 100%">
              <div v-if="gptRoleValue && gptReqValue">
                <el-row>
                  <div class="labelTitle">角色描述：</div>
                </el-row>
                <el-row>
                  <div v-html="gptRoleValue"/>
                  <!--<JsonView :jsonData="jsonValue"/>-->
                </el-row>
                <el-divider/>
                <el-row>
                  <div><span class="labelTitle">具体请求描述</span>：('<span style="color: red">【</span>'代表的是该位置在原来的页面上是图片)
                  </div>
                </el-row>
                <el-row>
                  <JsonView :jsonData="gptReqValue"/>
                  <!--<div v-text="gptReqValue"></div>-->
                </el-row>
              </div>
              <div v-else>
                <h3 style="text-align: center">{{ NoDataValue }}</h3>
                <h3 style="text-align: center;">请先到 <span style="color: #1c84c6;">[预览]</span>点击&nbsp;'翻译'&nbsp;按钮,发起GPT翻译才有具体的请求日志
                </h3>
              </div>
            </el-card>

          </el-tab-pane>

          <!--源样式-->
          <el-tab-pane label="源样式 => 入文章数据库" name="源样式 => 入文章数据库">
            <el-row :gutter="100">
              <!--左半部分-->
              <el-col :span="12">
                <div style="display: flex; justify-content: center; align-items: center; flex-direction: row;">
                  <span style="text-align: center;color: #409EFF">翻译前</span>
                  <el-button style="margin-left: auto;" type="primary" @click="onInsertArticleDB(article,articleUrl)">入源文章数据库
                  </el-button>
                </div>
                <el-card>
                  <div v-if="article">
                    <div>图片：</div>
                    <div v-if="article.article_imgValue" v-html="article.article_imgValue"/>
                    <div>标题：</div>
                    <div v-if="article.article_title" v-html="article.article_title"/>
                    <div>介绍：</div>
                    <div v-if="article.article_introduct" v-html="article.article_introduct"/>
                    <div>作者：</div>
                    <div v-if="article.article_author" v-html="article.article_author"/>
                    <div>内容：</div>
                    <div v-if="article.article_snexplores">{{ article.article_snexplores }}</div>
                  </div>
                </el-card>
              </el-col>
              <!--右半部分-->
              <el-col :span="12">
                <div>
                  <!--<el-button type="primary" @click="transalteArticle">翻译</el-button>-->
                  <div style="display: flex; justify-content: center; align-items: center; flex-direction: row;">
                    <span style="text-align: center;color: #409EFF">翻译后</span>
                    <!--<el-button  type="primary" @click="onInsertTranslateDB" :disabled="!articleAfter.articleAfter_snexplores"  style="margin-left: auto;">入文章概述数据库</el-button>-->
                    <el-button style="margin-left: auto;" type="primary" :disabled="articleAfterBtn" @click="onInsertTranslateDB(articleAfter)">
                      入文章概述数据库
                    </el-button>
                  </div>
                </div>
                <el-card>
                  <div v-if="articleAfter.articleAfter_snexplores">
                    <div>图片：</div>
                    <div v-if="article.article_imgValue" v-html="article.article_imgValue"/>
                    <div>标题：</div>
                    <div v-if="article.article_title" v-html="article.article_title"/>
                    <div>介绍：</div>
                    <div v-if="article.article_introduct" v-html="article.article_introduct"/>
                    <div>作者：</div>
                    <div v-if="article.article_author" v-html="article.article_author"/>
                    <div>内容：</div>
                    <div>{{ articleAfter.articleAfter_snexplores }}</div>
                  </div>
                  <div v-else>
                    <h3 style="text-align: center">{{ NoDataValue }}</h3>
                    <h3 style="text-align: center;">请先到 <span style="color: #1c84c6;">[预览]</span>点击&nbsp;'翻译'&nbsp;按钮,发起GPT翻译后,才有'入文章概述数据库'
                    </h3>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import {onMounted, watch} from "vue";
import {getArchaeologyByOne} from "@/api/smithsonianmag/archaeology";
import {getArchaeologyByOneAfter} from "../../../../api/smithsonianmag/archaeology.js";
import {useRoute} from 'vue-router'
import useNewsListStore from '@/store/modules/newsList.js';
import {storeToRefs} from "pinia";
import {getBugArticleList} from "../../../../api/bug/bugType.js";
import {articleList} from "../../../../api/bug/bugList/smithsonianmagList.js";
import {getArticleInfo, getArticleInfoTransalte} from "../../../../api/bug/bugInfo/bugArticleInfo.js";
import JsonView from '@/components/JsonView/index.vue';
import {ElMessage} from 'element-plus'
import {addArticleInfo} from "../../../../api/article/articleInfo.js";
import {addTranslateArticle, listTranslateArticle} from "../../../../api/article/translateArticle.js";
import articleInfo from "../../../../store/modules/articleInfo.js";

// todo: 联调前后端不同字数的 value值
const translateTypeList = ref([
  {label: '1300', value: '4'},
  {label: '1100', value: '3'},
  {label: '900', value: '2'},
  {label: '600', value: '1'},

  // {label: '1300', value: '13'},
  // {label: '1100', value: '14'},
  // {label: '900', value: '15'},
  // {label: '600', value: '16'},

  // {label: '1100', value: '11'},
  // {label: '900', value: '10'},
  // {label: '600', value: '9'},
  // {label: '困难', value: '3'},
  // {label: '中等', value: '2'},
  // {label: '简单', value: '1'}
])

const translateTypeId = ref();    //  文章翻译的类型【1:600; 2:900; 3:1100; 4:1300】
const articleId = ref();          //  文章添加数据库后的文章ID
// 翻译按钮事件
function onClickTranslate(item) {
  // console.log(item.label)
  // console.log(item.value)
  translateTypeId.value = item.value;
  articleAfter.value = {
    articleAfter_title: "",
    articleAfter_introduct: "",
    articleAfter_imgValue: "",
    articleAfter_author: "",
    articleAfter_snexplores: ""
  }
  NoDataValue.value = "Translating..."
  loading.value = true
  let articleInfoTransalteReq = {
    url: transalteInfoUrl.value,
    gptId: item.value
  }
  getSnexploresAfter(articleInfoTransalteReq)

}
// 使用 computed 属性来动态获取 placeholder 的值
const placeholder = computed(() => {
  return translateTypeList.value.length > 0 ? translateTypeList.value[0].label : '';
});
// const listLoading = ref(true)
const newsListStore = useNewsListStore()
const route = useRoute()
const svg = `
        <path class="path" d="
          M 30 15
          L 28 17
          M 25.61 25.61
          A 15 15, 0, 0, 1, 15 30
          A 15 15, 0, 1, 1, 27.99 7.5
          L 15 15
        " style="stroke-width: 4px; fill: rgba(0, 0, 0, 0)"/>
      `
let pageNum = ref(1); //当前页码
let pageSize = ref(5); //每页显示条数
let pageSizeArray = ref([]); //
let total = ref(0); //每页显示条数
const {proxy} = getCurrentInstance();
const open = ref(false);
//查询的searchLabel
const searchLabelList = ref([])
//tab高亮
const activeName = ref("预览")
const typeName = ref("")

// 遮罩层
const loading = ref(false)
const listMainLoading = ref(false)
const transalteBeforeInfo = ref(false)
// 表单参数
const form = ref({})
const url = ref('')
const wordsValue = ref('')
// 文章源URL
const articleUrl = ref('')
const dialog_activeName = ref("预览")
const transalteInfoUrl = ref("")
const NoDataValue = ref("No Data")
const articleAfterBtn = ref(true);   // 入文章概述按钮暗沉
// 文章列表数据
const articleListInfo = ref({
  typeName: '',
  typeUrl: '',
  pageSize: '',
  newsList: [],
  pageSizeArray: '',
  total: ''
})
// 文章翻译前数据
const article = ref({

  article_id:"",
  article_title: "",
  article_introduct: "",
  article_imgValue: "",
  article_author: "",
  article_snexplores: ""
})
// 文章翻译后数据
const articleAfter = ref({
  articleAfter_title: "",
  articleAfter_introduct: "",
  articleAfter_imgValue: "",
  articleAfter_author: "",
  articleAfter_snexplores: ""
})
// GPT请求的json格式的日志
const jsonValue = ref()
// GPT角色描述
const gptRoleValue = ref()
// GPT请求参数
const gptReqValue = ref()

/** 查询Snexplore信息 */
function getSnexplores(req) {
  getArticleInfo(req).then(res => {
    transalteBeforeInfo.value = false
    // console.log(res.data)
    //标题
    // console.log("标题=>", res.data.title)
    article.value.article_title = res.data.title
    //介绍
    // console.log("介绍=>", res.data.introduct)
    article.value.article_introduct = res.data.introduct
    //图片
    // console.log("介绍=>", res.data.imgValue)
    article.value.article_imgValue = res.data.imgValue
    //作者
    // console.log(res.data.author)
    article.value.article_author = res.data.author
    //内容
    // console.log(res.data.content)
    article.value.article_snexplores = res.data.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto"')
    // console.log(res)
  })
}

/** 查询Snexplore翻译后信息 */
function getSnexploresAfter(req) {
  getArticleInfoTransalte(req).then(res => {
    articleAfterBtn.value = false
    loading.value = false
    // console.log(res.data)
    //标题
    // console.log("标题=>", res.data.title)
    articleAfter.value.articleAfter_title = res.data.title
    //介绍
    // console.log("介绍=>", res.data.introduct)
    articleAfter.value.articleAfter_introduct = res.data.introduct
    // console.log("介绍=>", res.data.imgValue)
    articleAfter.value.articleAfter_imgValue = res.data.imgValue
    //作者
    // console.log(res.data.author)
    articleAfter.value.articleAfter_author = res.data.author
    //内容
    // console.log(res.data.content)
    // GPT请求参数后的日志
    // console.log(res.data.GPTLogInfo)
    // console.log(res.data.GPTLogInfo.messages[0].content)
    // console.log(res.data.GPTLogInfo.messages[1].content)
    articleAfter.value.articleAfter_snexplores = res.data.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto"').replace(/】/g, '');
    gptRoleValue.value = res.data.GPTLogInfo.messages[0].content
    gptReqValue.value = res.data.GPTLogInfo.messages[1].content
    jsonValue.value = res.data.GPTLogInfo.messages
  })
}

// 查看详情
function handleClick(item) {
  articleUrl.value = item.infoUrl
  open.value = true
  transalteBeforeInfo.value = true
  transalteInfoUrl.value = item.infoUrl
  getSnexplores(item.infoUrl);
}

//翻译按钮
function transalteArticle(translateType) {
  articleAfter.value = {
    articleAfter_title: "",
    articleAfter_introduct: "",
    articleAfter_imgValue: "",
    articleAfter_author: "",
    articleAfter_snexplores: ""
  }
  NoDataValue.value = "Translating..."
  loading.value = true
  let articleInfoTransalteReq = {
    url: transalteInfoUrl.value,
    gptId: translateType
  }
  getSnexploresAfter(articleInfoTransalteReq)
  // .then(()=>transalteInfoUrl.value="");
}

//取消
function elDialogCancel() {
  translateTypeId.value = '';
  articleId.value = '';
  article.value = {
    article_id:"",
    article_title: "",
    article_introduct: "",
    article_imgValue: "",
    article_author: "",
    article_snexplores: ""
  }
  articleAfter.value = {
    articleAfter_title: "",
    articleAfter_introduct: "",
    articleAfter_imgValue: "",
    articleAfter_author: "",
    articleAfter_snexplores: ""
  }
  loading.value = false
  wordsValue.value = ""
  NoDataValue.value = "No Data"
  open.value = false
}

const params = ref({
  bugArticleTypeReq: {
    articleTypeUrl: '',
    articleType: '',
    bugArticleParentName: ''
  },
  pageNum: "",
});
const title = ref("");
const articleType = ref(route.query.articleType); // 从路由中获取`articleType`
// 直接使用路由查询参数初始化列表
const listLoading = ref(false);

// 监听路由参数变化，确保获取到最新的articleType
watch(
    () => route.query.articleType,
    (newArticleType) => {
      if (newArticleType) {
        articleType.value = newArticleType;
        listLoading.value = true;
        initNewsList(newArticleType); // 根据最新的articleType获取数据
      }
    },
    { immediate: true } // 确保在组件加载时立即运行
);

// const {articleType} = storeToRefs(newsListStore)
// watch([articleType], (newValue, oldValue) => {
//   // console.log(newValue)
//   articleListInfo.value = {}
//   listLoading.value = true
//   initNewsList(newValue)
//   // initNewsList(newValue[0])
// })

// 获取类型的Url
function getNewsTypeUrl(reqParms) {
  return getBugArticleList(reqParms).then(res => {
    if (res.code === 200) {
      searchLabelList.value = res.data.rows
      return res.data.rows[0]
    }
  })
}

// 获取列表
function getNewsList(req) {
  articleList(req).then(res => {
    if (res.code === 200) {
      listMainLoading.value = false
      listLoading.value = false
      // console.log(res)
      articleListInfo.value.bugArticleTypeId = res.data.bugArticleTypeId
      articleListInfo.value.typeName = res.data.typeName
      articleListInfo.value.typeUrl = res.data.typeUrl
      articleListInfo.value.newsList = res.data.articleList
      articleListInfo.value.pageSize = res.data.pageSize
      articleListInfo.value.pageSizeArray = Array.of(res.data.pageSize)
      articleListInfo.value.total = res.data.totalNum
    }
  })
}

async function initNewsList(articleTypeValue) {
  let reqParms = {
    "articleType": articleTypeValue,
    "isDelete": 0,
  };
  params.value.pageNum = 1
  await getNewsTypeUrl(reqParms).then(res => {
    params.value.bugArticleTypeReq.articleTypeUrl = res.articleTypeUrl
    params.value.bugArticleTypeReq.articleType = res.articleType
    params.value.bugArticleTypeReq.bugArticleParentName = res.bugArticleParentName
    getNewsList(params.value)
  })

}




/** 查询Snexplore信息 */

/** 搜索按钮操作 */
function handleQuery() {
  params.value.bugArticleType.articleTypeUrl = url.value
  // getNewsList(params.value)
  // console.log("查询参数=>",url.value)
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryForm");
  handleQuery();
}

/** 分页 */
const handleSizeChange = (val) => {
  // console.log(`每页条数=>: ${val}`)
}
/** 当前页码 */
const handleCurrentChange = (val) => {
  listLoading.value = true
  params.value.pageNum = val
  getNewsList(params.value)
}

/** 入源文章数据库 */
function onInsertArticleDB(data,articleUrl) {
  let reqParms = {
    articleUrl:articleUrl,
    articleContent: data.article_snexplores,
    articleCover: data.article_imgValue,
    articleIntroduction: data.article_introduct,
    articleSource: data.article_author,
    articleTitle: data.article_title,
    articleTypeId: articleListInfo.value.bugArticleTypeId,
  };
  addArticleInfo(reqParms).then(res => {
    if (res.code === 200) {
      article.value.article_id = res.data
      articleId.value = res.data
      ElMessage.success('The source article database was successfully entered')
    }
  })
}

/** 入文章概述数据库 */
function onInsertTranslateDB(item) {
  if (!articleId.value) {
    ElMessage.error("请先点击【入源文章数据库】按钮,才有'入文章概述数据库'")
    return;
  }

  let reqParms = {
    articleId: articleId.value,            // 文章ID
    gptId: translateTypeId.value,         //  文章翻译的类型【1:600; 2:900; 3:1100; 4:1300】
    translateContent: item.articleAfter_snexplores  // 文章翻译后的文本
  }
  console.log(reqParms)
  addTranslateArticle(reqParms).then(res => {
    if (res.code === 200) {
      ElMessage.success('The translate article database was successfully entered')
    }
  })

}

onMounted(() => {
  articleListInfo.value = {};
  if (articleType.value) {
    listLoading.value = true;
    initNewsList(articleType.value); // 使用articleType获取数据
  }
  // listMainLoading.value = true
  // initNewsList(articleType.value);
})
</script>
<style lang="scss" scoped>
.app-container {
  padding-bottom: 0;
}

.demo-pagination-block + .demo-pagination-block {
  margin-top: 10px;
}

.demo-pagination-block .demonstration {
  margin-bottom: 16px;
}

.labelTitle {
  color: #1c84c6;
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
  font-size: 25px;
  font-weight: bold
}
</style>

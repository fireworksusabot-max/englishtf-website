<!--教师-文章详情-跳转-->
<template>
  <!--页眉开始-->
  <div class="header">
    <Header @handleSearchArticleInfoList="searchArticleInfoList" @handleGetArticleListByTypeId="getArticleListByTypeId"/>
  </div>
  <!--页眉结束-->
  <!--正文开始-->
  <div style="margin-top: 4vh">
    <!--PC端_正文_START-->
    <a-row v-if="isDesktop">
      <!--正文中间列表开始-->
      <a-col :offset="4" :span="12" >
        <!--正文文章列表_Start-->
        <div v-if="!articleType.isShowSearchArticleResult">
            <a-list
                :data-source="TextList"
                :loading="initLoading"
                class="demo-loadmore-list"
                item-layout="horizontal"
            >
              <template #renderItem="{ item }">
                <a-list-item>
                  <img
                      :src="item.articleCover"
                      alt="logo"
                      width="272"
                  />
                  <a-skeleton :loading="!!item.loading"  :title="false" active avatar>
                    <a-list-item-meta
                        style="margin-left: 5px"
                        :description="item.articleIntroduction"
                    >
                      <template #title>
                        <h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>
                      </template>
                    </a-list-item-meta>
                  </a-skeleton>
                </a-list-item>
              </template>
            </a-list>
        </div>
        <!--正文文章列表_End-->

        <!--搜索正文文章列表开始-->
        <div v-if="articleType.isShowSearchArticleResult">
          <!--文章搜索-START-->
          <a-list
              :data-source="TextList"
              :loading="initLoading"
              class="demo-loadmore-list"
              item-layout="horizontal"
          >
            <template #renderItem="{ item }">
              <a-list-item >
                <img
                    :src="item.articleCover"
                    alt="logo"
                    width="272"
                />
                <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                  <a-list-item-meta
                      style="margin-left: 5px"
                  >
                    <template #description>
                      <div @click="onClickArticle(item)" v-html="item.highlightArticleIntroduction"></div>
                    </template>
                    <template #title>
                      <div style="cursor:pointer;" @click="onClickArticle(item)" v-html="item.highlightArticleTitle"></div>
                    </template>
                  </a-list-item-meta>
                </a-skeleton>
              </a-list-item>
            </template>
          </a-list>
        </div>
        <!--搜索正文文章列表结束-->
      </a-col>
      <!--正文中间列表结束-->
      <!--正文右侧_热榜开始-->
      <a-col :offset="1" :span="7" style="padding-left: 4vw">
        <el-card class="update-log">
          <template v-slot:header>
            <div class="clearfix">
              <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px"/>
              <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
              <span style="float:right;cursor: pointer" @click="onRefresh">
                <!--<img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/> 换一换-->
                <img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/>
                <span style="font-size: 16px; margin-left: 5px">Refresh</span>
              </span>
            </div>
          </template>
          <div class="body">
            <a-list  size="large">
              <!--<template #renderItem="{ item }">-->
              <a-list-item v-for="(item,index) in hotArticlesInfoList">
                <el-row>
                  <el-col :span="1">
                    <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                    <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                    <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                    <span v-else style="color: #a1a3a6;font-size: 16px">{{ index+1 }}</span>
                  </el-col>
                  <el-col :span="23">
                    <div style="cursor: pointer;" @click="onArticleTitle(item)">
                      <el-row>
                        <el-col :span="9">
                          <img
                              :src="item.articleCover"
                              alt="logo"
                              width="102"
                          />
                        </el-col>
                        <el-col :span="15" style="font-size: 16px;">
                          {{ item.articleTitle }}
                        </el-col>
                      </el-row>
                    </div>
                  </el-col>
                  <!--<el-col :span="23">-->
                  <!--  <div style="font-size: 16px;cursor: pointer;" @click="onArticleTitle(item)">{{ item.articleTitle }}</div>-->
                  <!--</el-col>-->
                </el-row>
              </a-list-item>
              <!--</template>-->
            </a-list>
          </div>
        </el-card>
      </a-col>
      <!--正文右侧_热榜结束-->
    </a-row>
    <!--PC端_正文_END-->

    <!--iPad端_正文_START-->
    <a-row v-else-if="isTablet">
      <!--平板_正文中间列表开始-->
      <a-col :offset="1" :span="12" >
        <!--正文文章列表开始-->
        <a-list
            :data-source="TextList"
            :loading="initLoading"
            class="demo-loadmore-list"
            item-layout="horizontal"
        >
          <template #renderItem="{ item }">
            <a-list-item :style="{ height: '160px', padding:0 }">
              <img
                  :src="item.articleCover"
                  alt="cover"
                  style="width: 160px; height: 125px; object-fit: cover; border-radius: 6px;"
              />
              <a-skeleton :loading="!!item.loading"  :title="false" active avatar>
                <a-list-item-meta
                    style="margin-left: 8px"
                >
                  <template #title>
                    <div
                        style="cursor: pointer; font-size: 16px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                        @click="onClickArticle(item)"
                        v-html="articleType.isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                    ></div>
                  </template>
                  <template #description>
                    <div
                        style="font-size: 14px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                        v-html="articleType.isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                    ></div>
                  </template>
                </a-list-item-meta>
              </a-skeleton>
            </a-list-item>
          </template>
        </a-list>
        <!--正文文章列表结束-->
      </a-col>
      <!--平板_正文中间列表结束-->

      <!--平板_正文右侧_热榜开始-->
      <a-col  :xs="{ span: 10, offset: 0 }"
              :sm="{ span: 10, offset: 0 }"
              :md="{ span: 10, offset: 0 }"
              style="padding: 0; margin-left: 4vw">
        <el-card style="padding: 0 !important;">
          <template v-slot:header>
            <div class="clearfix">
              <img src="@/assets/images/student/icon/hot.png" style="width: 22px;height: 22px"/>
              <span style="font-size: 16px;padding-top: 10px">Hot Topic</span>
              <span style="float:right;cursor: pointer" @click="onRefresh">
                <img
                    src="@/assets/images/student/icon/refresh.png"
                    style="width: 16px;height: 16px"/>
                <span style="font-size: 14px; margin-left: 4px">Refresh</span>
              </span>
            </div>
          </template>
          <div class="body">
            <a-list  size="default">
              <a-list-item
                  v-for="(item,index) in hotArticlesInfoList"
                  :key="item.articleId"
                  :style="{ padding:0 }"
              >
                <el-row>
                  <el-col :span="2">
                    <span v-if="index===0" style="color: #ff403a;font-size: 14px">1</span>
                    <span v-else-if="index===1" style="color: #ff9500;font-size: 14px">2</span>
                    <span v-else-if="index===2" style="color: #fc0;font-size: 14px">3</span>
                    <span v-else style="color: #a1a3a6;font-size: 14px">{{ index+1 }}</span>
                  </el-col>
                  <el-col :span="22" @click="onArticleTitle(item)">
                    <el-row>
                      <el-col
                          :xs="{ span: 8, offset: 0 }"
                          :sm="{ span: 8, offset: 0 }"
                          :md="{ span: 8, offset: 0 }"
                      >
                        <img
                            :src="item.articleCover"
                            alt="cover"
                            style="width: 10vw; object-fit: cover; border-radius: 4px;"
                        />
                      </el-col>
                      <el-col
                          :xs="{ span: 16, offset: 0 }"
                          :sm="{ span: 16, offset: 0 }"
                          :md="{ span: 16, offset: 0 }"
                          style="margin-left: 0px;"
                      >
                        <div
                            style="
                                display: -webkit-box;
                                -webkit-line-clamp: 3;
                                -webkit-box-orient: vertical;
                                overflow: hidden;
                                font-size: clamp(10px, 2vw, 12px);
                              "
                        >
                          {{ item.articleTitle }}
                        </div>
                      </el-col>
                    </el-row>
                  </el-col>
                </el-row>
              </a-list-item>
            </a-list>
          </div>
        </el-card>
      </a-col>
      <!--平板_正文右侧_热榜结束-->
    </a-row>
    <!--iPad端_正文_END-->

    <!--移动端_正文_START-->
    <a-row v-else justify="center">
      <!--移动端_正文中间列表开始-->
      <a-col :span="22">
        <!--正文文章列表开始-->
        <a-list
            :data-source="TextList"
            :loading="initLoading"
        >
          <template #renderItem="{ item }">
            <a-list-item>
              <img
                  :src="item.articleCover"
                  alt="cover"
                  style="width: 100px; height: 75px; object-fit: cover; border-radius: 6px;"
              />
              <a-skeleton :loading="!!item.loading"  :title="false" active avatar>
                <a-list-item-meta
                    style="margin-left: 2vw"
                >
                  <template #title>
                    <div
                        style="cursor: pointer; font-size: 14px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                        @click="onClickArticle(item)"
                        v-html="articleType.isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                    ></div>
                  </template>
                  <template #description>
                    <div
                        style="font-size: 10px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                        v-html="articleType.isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                    ></div>
                  </template>
                </a-list-item-meta>
              </a-skeleton>
            </a-list-item>
          </template>
          <el-row v-if="!articleType.isShowSearchArticleResult">
            <el-col :span="24">
              <el-pagination
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="prev, pager, next"
                  @current-change="handleCurrentChange"
              />
            </el-col>
            <!--移动端_分页_END-->
          </el-row>
        </a-list>
        <!--正文文章列表结束-->
      </a-col>
      <!--移动端_正文中间列表结束-->
    </a-row>
    <!--移动端_正文_END-->

    <el-divider style="margin: 8px 0 8px 0" />

    <!--PC端_分页_START-->
    <el-row  v-if="isDesktop && !articleType.isShowSearchArticleResult">
      <el-col :offset="4" :span="12" >
        <el-pagination
            v-show="total > 0"
            :current-page="queryParams.pageNum"
            :page-size="queryParams.pageSize"
            :total="total"
            layout="total,prev, pager, next, jumper"
            @current-change="handleCurrentChange"
        />
      </el-col>
    </el-row>
    <!--PC端_分页_END-->

    <!--非PC_分页_START-->
    <el-row justify="center" v-if="isTablet && !articleType.isShowSearchArticleResult">
      <!--iPad端_分页_START-->
      <el-col :span="22">
        <el-pagination
            v-show="total > 0"
            :current-page="queryParams.pageNum"
            :page-size="queryParams.pageSize"
            :total="total"
            layout="total,prev, pager, next, jumper"
            @current-change="handleCurrentChange"
        />
      </el-col>
    </el-row>
    <!--iPad端_分页_END-->
  </div>
  <!--正文结束-->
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


import {ref, watch} from 'vue'
import {Search} from '@element-plus/icons-vue'
import useUserStore from '@/store/modules/user'
import {ElMessageBox} from "element-plus";
import {listArticleType} from "@/api/article/articleType.js";
import {listArticleInfo} from "@/api/article/articleInfo.js";
import useArticleInfoStore from "@/store/modules/articleInfo.js";
import { useRouter, useRoute } from 'vue-router'
import Header from "@/views/teacher/articleInfo/Header.vue";
import useArticleTypeStore from '@/store/modules/articleInfoType.js';
import {storeToRefs} from "pinia";
import {listHotArticlesInfo} from "../../../api/hotArticles/hotArticles.js";
import {getArticleInfo} from "../../../api/article/articleInfo.js";
import {getAssignmentAiQuestions} from "../../../api/aiQuestion/AIQuestionController.js";
import useAIQuestionStore from "../../../store/modules/aiQuestion.js";
import {searchArticles} from "../../../api/es/articleSearchController.js";

// 获取路由参数 articleTypeId
const route = useRoute();
// const articleTypeId = route.params.articleTypeId;
const articleTypeStore = useArticleTypeStore();
const {articleType} = storeToRefs(articleTypeStore);
const articleTypeId = articleType.value.articleTypeId;
const searchKeyWord = articleType.value.keyWord
// const articleType = articleTypeStore.$computed(() => articleTypeStore.articleType);
// const articleTypeId = articleType.value.articleTypeId;
const router = useRouter()
const articleInfoStore = useArticleInfoStore()
//任务数量
const classTaskNum = ref(0)
const userStore = useUserStore()
const mode = ref('top');
// const activeKey = ref(1);
const tabsValue = ref([])
// 触发tabs
const tabClick = val => {
  // key值
  queryParams.value.pageNum = 1
  queryParams.value.articleTypeId = val
  getTextListByTypeList(queryParams.value)
};
const count = 3;
const initLoading = ref(true);
const loading = ref(false);
const data = ref([]);
const list = ref([]);
const hotArticlesInfoList = ref([]);    // 文章热榜列表
const hotArticlesInfoListParams = ref({
  pageNum: '1',
  pageSize: '5',
});
const AIQuestionQueryReq = ref({
  'id':'',
  'sourceArticleId':''
});
const AIQuestionStore = useAIQuestionStore();

/** 初次获取文章热榜列表 */
function initHotArticles(query) {
  listHotArticlesInfo(query).then(res=>{
    if (res.code === 200 ) {
      // console.log(res.rows)
      // console.log(res.total)
      hotArticlesInfoList.value = res.rows;
    }
  })
}


//换一换
function onRefresh() {
  console.log('换一换')
}

const total = ref()
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  articleTypeId: articleTypeId.value
});
//文章列表
const TextList = ref([]);


/** 获取文章类型 */
function getArticleListByTypeId(articleTypeId) {
  queryParams.value.articleTypeId = articleTypeId
  getTextListByTypeList(queryParams.value)
}

//通过请求参数,查询文章列表
function getTextListByTypeList(req){
  listArticleInfo(req).then(res=>{
    if (res.code === 200){
      TextList.value = res.rows
      total.value = res.total
    }
  })
}
/** 点击文章热榜Title事件 */
function onArticleTitle(item) {
  getArticleInfo(item.articleId).then(res=>{
    if (res.code === 200) {
      onClickArticle(res.data)
    }
  })
}
/** 当前页码 */
const handleCurrentChange = (val) => {
  queryParams.value.pageNum = val
  getTextListByTypeList(queryParams.value)
}
/** 跳转具体文章页面 */
function onClickArticle(item){
  getArticleInfo(item.articleId).then(res => {
    if(res.code === 200) {
      articleInfoStore.setArticleInfo(res.data)
      initAIQuestion(item.articleId)
      router.push('/teacher/articleInfo')
    } else{
      ElMessage.error(res.msg)
    }
  })

}
/** 初始化AI题目 */
function initAIQuestion(articleIdValue) {
  AIQuestionQueryReq.value.sourceArticleId = articleIdValue;
  getAssignmentAiQuestions(AIQuestionQueryReq.value).then(res=>{
    if (res.code === 200) {
      AIQuestionStore.setAIQuestion(res.data)
    }else {
      console.error(res.msg)
    }
  })
}


/** 搜索文章信息 */
function searchArticleInfoList(keyWord) {
  searchArticles(keyWord).then(res => {
    articleTypeStore.setKeyWord(keyWord)
    TextList.value = res
  })
}

onMounted(()=>{
  // 加载热榜
  initHotArticles(hotArticlesInfoListParams.value);

  if (searchKeyWord) {
    // 若是有搜索关键词
    searchArticleInfoList(searchKeyWord)
  }

  if (articleTypeId) {
    // 若有类型
    queryParams.value.articleTypeId = articleTypeId
    getTextListByTypeList(queryParams.value)
  }
  initLoading.value = false;
})
</script>

<style lang="scss" scoped>
:deep(em) {
  color: red;
  font-weight: bold;
}
//页眉
.header {
  //页眉背景图
  .header_background {
    width: 100%;
    z-index: 1;
  }

  //页眉_顶部栏
  .header_topbar {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;

    .header_topbar_row {
      background-color: #FFFFFF;
      opacity: 0.8;
      height: 3vw;
      // 页眉_顶部栏_左侧logo
      .header_topbar_left_logo {
        z-index: 4;
        position: absolute;
        opacity: 1;
        top: 5px;
        left: 2vw;
      }
    ;

      // 页眉_顶部栏_右侧_Class Task
      .header_topbar_right_ClassTask {
        z-index: 4;
        cursor: pointer;
        color: #4D85D8;
        font-size: 18px;
        position: absolute;
        opacity: 1;
        top: 8px;
        right: 3vw;
        width: 200px;
        // Class Task图片
        .header_topbar_right_ClassTask_img {
          margin-left: 5px;
          width: 35px;
          height: 35px;
        }
      }
    ;

      // 页眉_顶部栏_右侧_用户头像
      .avatar-container {
        margin-right: 40px;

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
    }
  }

  //页眉_搜索栏上方
  .header_topbar_above {
    position: absolute;
    top: 18vh;
    left: 0;
    right: 0;
    z-index: 2;
    //页眉_搜索栏上方_文字
    .header_topbar_above_text {
      color: #FFFFFF;
      font-size: 55px;
      font-weight: bold;
      letter-spacing: 2px;
      text-align: center;
    }
  }

  //页眉_搜索输入框
  .header_topbar_search {
    position: absolute;
    top: 28vh;
    left: 0;
    right: 0;
    z-index: 2;
    //<el-input>输入样式
    .header_topbar_search_input {
      width: 50vw;
      height: 5vh
    }
  }
}

li.ant-list-item {
  padding-left: 0px;
  padding-right: 0px;
}
//加载
.demo-loadmore-list {
  min-height: 350px;
}

.update-log {
  width: 25vw;
}



.avatar-container {
  margin-right: 40px;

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
</style>

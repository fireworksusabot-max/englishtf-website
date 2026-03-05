<!--教师-收藏文章-->
<template>
  <div style="width: 100%;height: 100%">
    <!--PC_iPad端_正文文章列表_START-->
    <a-list
        v-if="!isMobile"
        :data-source="collectArticleList"
        :loading="initLoading"
        class="demo-loadmore-list"
        item-layout="horizontal"
    >
      <template #renderItem="{ item }">
        <a-list-item>
          <img
              :src="item.articleCover"
              alt="logo"
              width="130"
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
    <!--PC_iPad端_正文文章列表_END-->

    <!--移动端_正文文章列表_START-->
    <a-list
        v-if="isMobile"
        :data-source="collectArticleList"
        :loading="initLoading"
        class="demo-loadmore-list"
        item-layout="horizontal"
    >
      <template #renderItem="{ item }">
        <a-list-item style="margin: 8px 0 8px 0">
          <img
              :src="item.articleCover"
              alt="logo"
              style="width: 100px; height: 75px; object-fit: cover;"
          />
          <a-skeleton :loading="!!item.loading"  :title="false" active avatar>
            <a-list-item-meta
                style="margin-left: 5px"
            >
              <template #title>
                <div
                    style="cursor:pointer; font-size: 12px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                    @click="onClickArticle(item)">
                  {{ item.articleTitle }}
                </div>
              </template>
              <template #description>
                <div style="font-size: 10px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" v-html="item.articleIntroduction">
                </div>
              </template>
            </a-list-item-meta>
          </a-skeleton>
        </a-list-item>
      </template>
    </a-list>
    <!--移动端_正文文章列表_END-->

    <el-divider style="margin: 8px 0 8px 0"/>

    <!--PC端_iPad端_分页_START-->
    <el-pagination
        v-if="!isMobile"
        v-show="total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :total="total"
        layout="total,prev, pager, next, jumper"
        @current-change="handleCurrentChange"
    />
    <!--PC端_iPad端_分页_END-->

    <!--移动端_分页_START-->
    <el-pagination
        v-if="isMobile"
        v-show="total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :total="total"
        :page-count="queryParams.pageNum>3? 3:queryParams.pageNum"
        layout="total,prev, pager, next"
        @current-change="handleCurrentChange"
    />
    <!--移动端_iPad端_分页_END-->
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

import {ref, watch} from "vue";
import {getArticleListByGroupId} from "@/api/collect/collectArticle/collectArticleController.js";
import useArticleInfoStore from "@/store/modules/articleInfo.js";
import { useRouter } from 'vue-router'
import {getAssignmentAiQuestions} from "../../../../api/aiQuestion/AIQuestionController.js";
import useAIQuestionStore from "../../../../store/modules/aiQuestion.js";

const router = useRouter()
// 接收父组件传递过来的值
const collectArticleFileGroupId = defineProps(['collectArticleFileGroupIdValue']);
const collectArticleList = ref([]);
const total = ref();
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  collectGroupId: JSON.parse(JSON.stringify(collectArticleFileGroupId)).collectArticleFileGroupIdValue
});
const articleInfoStore = useArticleInfoStore()
const AIQuestionQueryReq = ref({
  'id':'',
  'sourceArticleId':''
});
const AIQuestionStore = useAIQuestionStore();

watch(collectArticleFileGroupId,(newValue,oldValue)=>{
  queryParams.value.collectGroupId = newValue.collectArticleFileGroupIdValue
  getArticleListByGroupID(queryParams.value)
})

/** 通过收藏夹组ID,获取收藏文章列表 */
function getArticleListByGroupID(queryParam) {
  getArticleListByGroupId(queryParam).then(res=>{
    if (res.code === 200) {
      collectArticleList.value = res.rows
      total.value = res.total
    }
  })
}

/** 跳转页面 */
function onClickArticle(item){
  articleInfoStore.setArticleInfo(item)
  initAIQuestion(item.articleId)
  router.push('/teacher/articleInfo')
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

/** 当前页码 */
const handleCurrentChange = (val) => {
  queryParams.value.pageNum = val
  getArticleListByGroupID(queryParams.value)
}

onMounted(()=>{
  getArticleListByGroupID(queryParams.value)
})

</script>

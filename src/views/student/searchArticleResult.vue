<template>
  <div class="search-article">
    <el-row>
      <el-col :span="24">
        <a-list
            v-if="TextList"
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
        <!--<el-pagination-->
        <!--    v-show="total > 0"-->
        <!--    :current-page="queryParams.pageNum"-->
        <!--    :page-size="queryParams.pageSize"-->
        <!--    :total="total"-->
        <!--    layout="total,prev, pager, next, jumper"-->
        <!--    @current-change="handleCurrentChange"-->
        <!--/>-->
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import {searchQuestionVOByPage} from "@/api/article/articleInfo.js";
import {ref} from "vue";
import useArticleInfoStore from "@/store/modules/articleInfo.js";
import { useRouter } from 'vue-router'
import {getArticleInfo} from "../../api/article/articleInfo.js";

//文章列表
const TextList = ref();
const articleInfoStore = useArticleInfoStore()
const router = useRouter()
const total = ref()
const queryParams = ref({
  pageNum: 1,
  pageSize: 10
})

/** ES 搜索 */
function getSearchQuestionVOByPage(text) {
  let articleInfoQueryReq = {
    searchText: text,
    current: 1,
    pageSize: 10
  }
  searchQuestionVOByPage(articleInfoQueryReq).then(res => {
    TextList.value = res.data.records
    console.log('ES 搜索结果===>')
    console.log(res.data)
    console.log(res.data.records)
    console.log(res.data.total)
    console.log(res.data.pages)
    console.log(res.data.size)
  })
}

/** 重置文章数据 */
function  resetArticle() {
  TextList.value = ''
}

/** 文章跳转 */
function onClickArticle(item) {
  console.log(item.articleId)
  // 网络请求，赋值
  getArticleInfo(item.articleId).then(res=>{
    articleInfoStore.cleanArticleInfo(); // 重置数据
    articleInfoStore.setArticleInfo(res.data).then(()=>{
      const url = '/articleInfo';
      const fullUrl = `${window.location.origin}${url}`;
      window.open(fullUrl, '_blank');
    })
  })
}

/** 切换分页 */
function handleCurrentChange(val) {
  // queryParams.value.pageNum = val
}
defineExpose({getSearchQuestionVOByPage, resetArticle})
</script>

<style lang="scss" scoped>
.search-article {
  width: 100%;
  height: 100%;
}
//加载
.demo-loadmore-list {
  min-height: 350px;
}
</style>

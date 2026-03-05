<!--【教师】任务草稿-->
<template>
  <div class="tea_class_task">
    <!-- 筛选条件-START -->
    <el-form ref="queryRef" :inline="true" :model="queryParams"
             :label-width="isMobile?'40px':'68px'" >
      <el-form-item  prop="articleTypeUrl">
        <template #label><span :class="{'mobile-title-font': isMobile}">更新时间</span></template>
        <el-date-picker
            :style="{
                width: isMobile ? '100%' : '240px',
                '--el-date-editor-width': isMobile ? '100%' : '240px'
            }"
            type="daterange"
            v-model="searchDateRange"
            :end-placeholder="isMobile ? '结束' : '结束日期'"
            :start-placeholder="isMobile ? '开始' : '开始日期'"
            range-separator="-"
            value-format="YYYY-MM-DD"
        ></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button :size="isMobile ? 'small' : 'default'"  icon="Search" type="primary" @click="handleQuery">
          <span :class="{'mobile-font': isMobile}">搜索</span>
        </el-button>
        <el-button :size="isMobile ? 'small' : 'default'"  icon="Refresh" @click="resetQuery">
          <span :class="{'mobile-font': isMobile}">重置</span>
        </el-button>
      </el-form-item>
    </el-form>
    <!--<el-button icon="Delete" style="margin-bottom: 5px" type="danger">多选删除</el-button>-->
    <!-- 筛选条件-END -->
    <!--任务草稿-START-->
    <el-table :data="draftList" border style="height: 71vh;padding-right: 4px" width="82vw">
      <!--<el-row v-for="(item, index) in draftList" :key="index" class="form_row">-->
      <el-table-column align="center" label="任务" width="350">
        <template #default="scope">
          <el-row>
            <el-col :span="7" class="image-container">
              <el-row>
                <img v-if="scope.row.taskAvatar" :src="scope.row.taskAvatar" style="width: 88px; height: 88px; ">
                <img v-else :src="defAva" style="width: 88px; height: 88px; ">
              </el-row>
            </el-col>
            <el-col :span="17" class="task-info">
              <el-row><span class="task_title">{{ scope.row.taskName }}</span></el-row>
              <el-row><span class="task_description" v-html="scope.row.taskDescription"></span></el-row>
            </el-col>
          </el-row>
        </template>
      </el-table-column>

      <el-table-column align="center" label="文章" width="680">
        <template #default="scope">
          <el-row>
            <el-col :span="4" class="image-container">
              <el-row>
                <img :src="scope.row.articleCover" style="width: 102px; height: 78px; ">
              </el-row>
            </el-col>
            <el-col :span="20">
              <el-row><span class="task_title">{{ scope.row.articleTitle }}</span></el-row>
              <el-row><span class="task_description">{{ scope.row.articleIntroduction }}</span></el-row>
            </el-col>
          </el-row>
        </template>
      </el-table-column>

      <el-table-column align="center" label="时间" prop="updateTime" width="160"/>

      <el-table-column align="center" fixed="right" label="操作" width="200">
        <template #default="scope">
          <el-button link type="primary" @click="handleEdit(scope.row)">编辑草稿</el-button>
          <el-button link type="primary" @click="handlePreView(scope.row)">预览草稿</el-button>
          <el-button link type="success" @click="handlePublishTaskInfo(scope.row)">发布任务</el-button>
          <el-button link type="danger" @click="handleDelTaskInfo(scope.row)">删除草稿</el-button>
        </template>
      </el-table-column>
      <!--    <el-row><span style="text-align: right; width: 100%;color: #282828">{{ item.updateTime }}</span></el-row>-->
      <!--    <el-row align="middle" class="action-row">-->
      <!--      &lt;!&ndash; 编辑按钮 &ndash;&gt;-->
      <!--      <span>编辑</span>-->
      <!--      &lt;!&ndash; 浏览按钮 &ndash;&gt;-->
      <!--      <span>浏览</span>-->
      <!--      &lt;!&ndash; 删除菜单 &ndash;&gt;-->
      <!--      <el-dropdown class="delete-dropdown">-->
      <!--        <span class="el-dropdown-link">-->
      <!--          <el-icon class="el-icon&#45;&#45;right"><More color="#606266"/></el-icon>-->
      <!--        </span>-->
      <!--        <template #dropdown>-->
      <!--          <el-dropdown-menu>-->
      <!--            <el-dropdown-item @click="onClickDropdownItem">-->
      <!--              删除-->
      <!--            </el-dropdown-item>-->
      <!--          </el-dropdown-menu>-->
      <!--        </template>-->
      <!--      </el-dropdown>-->
      <!--    </el-row>-->
      <!--  <el-col :span="3" class="task-col">-->

      <!--  </el-col>-->
      <!--</el-row>-->
    </el-table>
    <!-- 任务草稿-END -->

    <!-- 非移动端_任务表格分页-START -->
    <el-pagination
        v-if="!isMobile"
        v-show="queryParams.total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-count="queryParams.pageNum>3? 3:queryParams.pageNum"
        :page-sizes="[10,20,50]"
        :total="queryParams.total"
        layout="total, sizes, prev, pager, next, jumper"
        style="margin-top: 6px"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 非移动端_任务表格分页-END -->

    <!-- 移动端_任务表格分页-START -->
    <el-pagination
        v-if="isMobile"
        v-show="queryParams.total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-sizes="[10,20,50]"
        :total="queryParams.total"
        :page-count="queryParams.pageNum>3? 3:queryParams.pageNum"
        layout="total, sizes, prev, pager, next"
        style="margin-top: 6px"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 移动端_任务表格分页-END -->

    <!--任务草稿预览-START-->
    <ArticleDraftPreview ref="articleDraftPreviewDialog"/>
    <!--任务草稿预览-END-->

    <!-- 任务草稿编辑-START -->
    <EditArticleDraftDialog @refreshDraftList="getDraftList" ref="editArticleDraftDialog"/>
    <!-- 任务草稿编辑-END -->

    <!-- 任务草稿删除-START -->
    <DelArticleDraftDialog @refreshDraftList="getDraftList" ref="delArticleDraftDialog"/>
    <!-- 任务草稿删除-END -->

    <!-- 发布任务-START -->
    <PublishDraftDialog @refreshDraftList="getDraftList" ref="publishDraftDialog"/>
    <!-- 发布任务-END -->


    <!-- 任务删除-START -->
    <!--<DeleteDraftDialog @refreshDraftList="getDraftList" ref="deleteDraftDialog"/>-->
    <!-- 任务删除-END -->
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

import PublishDraftDialog from './PublishDraftDialog.vue';
import ArticleDraftPreview from './ArticleDraftPreview.vue';
import EditArticleDraftDialog from './EditArticleDraftDialog.vue';
import DelArticleDraftDialog from './DelArticleDraftDialog.vue';
import {getTaskDraftList} from "../../../../api/task/taskDraftController.js";
import defAva from '@/assets/images/profile.jpg';
import {getArticleInfo} from "../../../../api/article/articleInfo.js";
import useTaskDraftStore from "../../../../store/modules/taskDraft.js";
import {getClassInfoListByUserId} from "../../../../api/teacher/classManage/classInfoController.js";
import {ElMessage} from "element-plus";

const queryParams = ref({
  total: 0,
  pageNum: 1,
  pageSize: 10,
  startDate: "",
  endDate: "",
});
const draftList = ref([]);
const editArticleDraftDialog = ref();
const delArticleDraftDialog = ref();
const articleDraftPreviewDialog = ref();
const publishDraftDialog = ref();
const taskDraftStore = useTaskDraftStore();
const searchDateRange = ref([])

/** 搜索 */
function handleQuery() {
  queryParams.value.startDate = searchDateRange.value?.[0] ?? "";
  queryParams.value.endDate = searchDateRange.value?.[1] ?? "";
  getDraftList();
}

/** 重置搜索 */
function resetQuery() {
  queryParams.value.startDate = "";
  queryParams.value.endDate = "";
  searchDateRange.value = [];
  handleQuery();
}
/** 获取任务草稿列表 */
function getDraftList() {
  getTaskDraftList(queryParams.value).then(res => {
    if (res.code === 200) {
      queryParams.value.total = res.total;
      draftList.value = res.rows;
    }
  })
}

/** 发布任务 */
function handlePublishTaskInfo(row) {
  // 获取班级列表
  getClassInfoListByUserId().then(res=>{
    const clasInfoList = res.data;
    // console.log('clasInfoList')
    // console.log(clasInfoList)
    publishDraftDialog.value.reset('任务详情', '发布任务', true, row,clasInfoList);
  })
}
/** 删除 */
function handleDelTaskInfo(row) {
  taskDraftStore.setTaskDraft(row);
  delArticleDraftDialog.value.reset('删除草稿', '删除草稿', true, row);
}
/** 编辑 */
function handleEdit(row) {
  taskDraftStore.setTaskDraft(row);
  editArticleDraftDialog.value.reset('任务草稿详情', '发布任务', true, row);
}

/** 预览 */
function handlePreView(row) {
  getArticleInfo(row.articleId).then(res => {
    articleDraftPreviewDialog.value.reset('文章详情', true, res.data, row.questionList);
  })
}

onMounted(() => {
  getDraftList();
})
</script>

<style lang="scss" scoped>
@media (max-width: 768px) {
  .el-date-range-picker .el-picker-panel__body {
    min-width: 100% !important;
    max-width: 50vw !important;
  }
  .el-date-range-picker__content{
    width: 100% !important;
  }
  .el-date-range-picker{
    width: 100% !important;
  }
}

.mobile-title-font {
  font-size: 14px;
  font-weight: 500;
}
.tea_class_task {
  width: 100%;
  height: 100%;
  padding: 10px;
}

.mobile-font{
  font-size: 14px;
}

.mobile-title-font{
  font-size: 14px;
  font-weight: bold;
}

/* 表格数据 */
.form_row {
  margin-bottom: 5px;
  padding: 10px;
  border-bottom: 1px solid #cecccc;
}


/* 任务图片 */
.image-container {
  display: flex;
  align-items: center; /* 垂直居中 */
  padding: 2px 0 2px 0;
}

.task-info {
  display: flex;
  flex-direction: column; /* 垂直排列 */
  justify-content: center; /* 垂直居中 */
  //  height: 98px;            /* 确保列有足够的高度来居中 */
}

/* 任务标题 */
.task_title {
  font-weight: bold;
  font-size: 16px; /* 增加字体大小，让标题更醒目 */
  color: #333; /* 深色标题，强调内容 */
  text-align: left;
  margin-bottom: 4px; /* 与描述之间留出间距 */
  line-height: 1.5; /* 增加行高，让标题更易读 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 任务描述 */
.task_description {
  font-size: 14px; /* 较小的字体，突出标题的层级 */
  color: #666; /* 浅灰色，减弱视觉压力 */
  text-align: left;
  line-height: 1.4; /* 提升段落的舒适度 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 弹窗row */
.dialog_row {
  margin: 0 0 10px 0;
}

/* 弹窗label标题 */
.dialog_label_title {
  font-weight: bold;
  color: #0e0e0e;
}

/* 弹窗label内容 */
.dialog_label_content {
  color: #0e0e0e;
}

.task-col {
  display: flex;
  flex-direction: column;
  justify-content: center; /* 垂直居中 */
  height: 100%;
}

.action-row {
  color: #409EFF;
  margin-top: 12px;
  cursor: pointer;
  display: flex;
  align-items: center; /* 垂直居中 */
  justify-content: flex-end; /* 将元素推到右边 */
  gap: 15px; /* 增加按钮之间的间距 */
}

</style>

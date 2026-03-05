<!--班级任务_班级学生-->
<template>
  <div class="class_student_manage">
    <!-- 非移动端_搜索框-START -->
    <el-row v-if="!isMobile">
      <el-col :span="18">
        <el-form :inline="true" :model="queryParams" label-width="68px">
          <el-form-item class="el_table_fontsize_16" label="成员姓名" prop="studentName">
            <el-input
                v-model="queryParams.studentName"
                clearable
                placeholder="请输入成员姓名"
            />
          </el-form-item>

          <el-form-item label="账号状态" prop="studentAccountStatus">
            <el-select v-model="queryParams.studentAccountStatus" clearable placeholder="选择账号状态">
              <el-option
                  v-for="dict in studentAccountStatus_yes_no"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item>
            <el-button disabled type="primary" style="width: 80px" @click="onSearch(queryParams)">搜索</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
    <!-- 非移动端_搜索框-END -->

    <!-- 移动端_搜索框-START -->
    <el-row v-if="isMobile">
      <el-col :span="24">
        <el-form :inline="true" :model="queryParams" label-width="68px">
          <el-form-item class="el_table_fontsize_16" label="成员姓名" prop="studentName">
            <el-input
                v-model="queryParams.studentName"
                clearable
                placeholder="请输入成员姓名"
            />
          </el-form-item>

          <el-form-item label="账号状态" prop="studentAccountStatus">
            <el-select v-model="queryParams.studentAccountStatus" clearable placeholder="选择账号状态">
              <el-option
                  v-for="dict in studentAccountStatus_yes_no"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item>
            <el-button disabled type="primary" style="width: 80px" @click="onSearch(queryParams)">搜索</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
    <!-- 移动端_搜索框-END -->

    <!-- PC端_表格-START -->
    <el-row v-if="isDesktop" class="table_container el_row_margin_top_10">
      <el-table :data="studentList" border class="el_table_fontsize_16" @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <!--<el-table-column align="center" fixed="left" label="账号状态" prop="studentAccountStatus" width="100">-->
        <!--  <template #default="scope">-->
        <!--    <el-tag v-if="scope.row.studentAccountStatus === '0'" type="primary">正常</el-tag>-->
        <!--    <el-tag v-if="scope.row.studentAccountStatus === '1'" type="danger">封禁</el-tag>-->
        <!--  </template>-->
        <!--</el-table-column>-->
        <!--todo: 任务完成情况-->
        <el-table-column align="center" fixed="left" label="完成情况" prop="taskStatus" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.taskStatus === 0" type="info">未完成</el-tag>
            <el-tag v-else-if="scope.row.taskStatus === 1" type="success">已提交</el-tag>
            <el-tag v-else-if="scope.row.taskStatus === 2" type="danger">已评阅</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="left" label="成员姓名" prop="studentName" width="180"/>
        <el-table-column align="center" label="成员学号" prop="studentNumber" width="180"/>
        <el-table-column align="center" label="账号" prop="userName" width="220">
          <template #default="scope">
            <span>{{scope.row.userName}}</span>
            <!-- 复制图标 -->
            <el-tooltip effect="dark" content="点击复制" placement="top">
              <el-button @click="copyToClipboard(scope.row.userName)" type="text" class="copy-icon-button">
                <el-icon><DocumentCopy /></el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <!--<el-table-column align="center" label="班级名称" prop="className" width="200"/>-->

        <el-table-column align="center" label="性别" prop="studentSex" width="100">
          <template #default="scope">
            <el-text v-if="scope.row.studentSex==='0'">男</el-text>
            <el-text v-else-if="scope.row.studentSex==='1'">女</el-text>
            <el-text v-else>未知</el-text>
          </template>
        </el-table-column>
        <!--todo:任务提交时间-->
        <el-table-column align="center" label="提交时间" prop="submitTime" width="200">
          <template #default="scope">
            <span v-if="scope.row.submitTime">{{scope.row.submitTime}}</span>
            <span v-else>NAN</span>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="right" label="操作" >
          <template #default="scope">
            <el-button link type="primary" @click="handleStuHomeWork(scope.row)">成员完成情况</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- PC端_表格-END -->

    <!-- iPad端_表格-START -->
    <el-row v-if="isTablet" class="table_container el_row_margin_top_10">
      <el-table :data="studentList" border class="el_table_fontsize_16" @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <!--<el-table-column align="center" fixed="left" label="账号状态" prop="studentAccountStatus" width="100">-->
        <!--  <template #default="scope">-->
        <!--    <el-tag v-if="scope.row.studentAccountStatus === '0'" type="primary">正常</el-tag>-->
        <!--    <el-tag v-if="scope.row.studentAccountStatus === '1'" type="danger">封禁</el-tag>-->
        <!--  </template>-->
        <!--</el-table-column>-->
        <!--todo: 任务完成情况-->
        <el-table-column align="center" fixed="left" label="完成情况" prop="taskStatus" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.taskStatus === 0" type="info">未完成</el-tag>
            <el-tag v-else-if="scope.row.taskStatus === 1" type="success">已提交</el-tag>
            <el-tag v-else-if="scope.row.taskStatus === 2" type="danger">已评阅</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="left" label="成员姓名" prop="studentName" width="180"/>
        <el-table-column align="center" label="成员学号" prop="studentNumber" width="180"/>
        <el-table-column align="center" label="账号" prop="userName" width="220">
          <template #default="scope">
            <span>{{scope.row.userName}}</span>
            <!-- 复制图标 -->
            <el-tooltip effect="dark" content="点击复制" placement="top">
              <el-button @click="copyToClipboard(scope.row.userName)" type="text" class="copy-icon-button">
                <el-icon><DocumentCopy /></el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <!--<el-table-column align="center" label="班级名称" prop="className" width="200"/>-->

        <el-table-column align="center" label="性别" prop="studentSex" width="100">
          <template #default="scope">
            <el-text v-if="scope.row.studentSex==='0'">男</el-text>
            <el-text v-else-if="scope.row.studentSex==='1'">女</el-text>
            <el-text v-else>未知</el-text>
          </template>
        </el-table-column>
        <!--todo:任务提交时间-->
        <el-table-column align="center" label="提交时间" prop="submitTime" width="200">
          <template #default="scope">
            <span v-if="scope.row.submitTime">{{scope.row.submitTime}}</span>
            <span v-else>NAN</span>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="right" label="操作" width="148">
          <template #default="scope">
            <el-button link type="primary" @click="handleStuHomeWork(scope.row)">成员完成情况</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- iPad端_表格-END -->

    <!-- 移动端_表格-START -->
    <el-row v-if="isMobile">
        <el-table
            :data="studentList"
            border
            class="el_table_fontsize_16"
            width="98vw"
            @selection-change="handleSelectionChange"
        >
          <el-table-column align="center" type="selection" width="55"/>
          <el-table-column align="center" label="完成情况" prop="taskStatus" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.taskStatus === 0" type="info">未完成</el-tag>
              <el-tag v-else-if="scope.row.taskStatus === 1" type="success">已提交</el-tag>
              <el-tag v-else-if="scope.row.taskStatus === 2" type="danger">已评阅</el-tag>
            </template>
          </el-table-column>
          <el-table-column align="center" label="成员姓名" prop="studentName" width="120"/>
          <el-table-column align="center" label="成员学号" prop="studentNumber" width="120"/>
          <el-table-column align="center" label="账号" prop="userName" width="150">
            <template #default="scope">
              <span>{{ scope.row.userName }}</span>
              <el-tooltip content="点击复制" placement="top">
                <el-button @click="copyToClipboard(scope.row.userName)" type="text" class="copy-icon-button">
                  <el-icon><DocumentCopy /></el-icon>
                </el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column align="center" fixed="right" label="操作" width="70">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  style="white-space: normal; line-height: 1.2; padding: 0 5px;"
                  @click="handleStuHomeWork(scope.row)"
              >
              成员完成情况
              </el-button>
            </template>
          </el-table-column>
        </el-table>
    </el-row>
    <!-- 移动端_表格-END -->

    <!-- 非移动端_班级学生信息分页-START -->
    <el-pagination
        v-if="!isMobile"
        v-show="queryParams.total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-sizes="[10]"
        :total="queryParams.total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 非移动端_班级学生信息分页-END -->

    <!-- 移动端_班级学生信息分页-START -->
    <el-pagination
        v-if="isMobile"
        v-show="queryParams.total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-sizes="[10]"
        :page-count="queryParams.pageNum>3? 3:queryParams.pageNum"
        :total="queryParams.total"
        layout="total, sizes, prev, next"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 移动端_班级学生信息分页-END -->

    <!-- 学生作业详情-START -->
    <ArticleForTaskPreview ref="articleForTaskPreview"/>
    <!-- 学生作业详情-END -->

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

import ArticleForTaskPreview from './ArticleForTaskPreview.vue';
import {ElMessage, ElMessageBox} from "element-plus";
import { useRoute } from 'vue-router';
import {deleteClassStudent, getClassInfoList} from "@/api/teacher/classManage/classStudentInfoController.js";
import {
  getClassStuPublishList,
  getTaskPublishConditionForTea,
  getTaskPublishConditionList
} from "../../../../api/task/taskPublishController.js";
import {getTaskArticleInfo} from "../../../../api/task/taskInfoController.js";

const studentList = ref([]);  // 班级学生
const isOpenCreateStuDialog = ref(false);
const articleForTaskPreview = ref();
// 搜索
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  total: 0,
  taskInfoId: '',
  classId: '',
  studentAccountStatus: '',
  studentName: '',
});
const lowerGradeForm = ref({
  classId: '',
  createAccountNum:0
});
// 学生账号状态选择
const studentAccountStatus_yes_no = ref([
  {
    "label": "正常",
    "value": "0"
  }, {
    "label": "封禁",
    "value": "1"
  }
])
const articleTaskQuestion = ref({})
const route = useRoute();
// 获取路由参数 classId
const classId = route.params.classId;
const taskInfoId = route.params.taskInfoId;

/** 查询 */
function onSearch(value) {

}

/** 复制功能 */
function copyToClipboard(value) {
  // 使用 Clipboard API
  navigator.clipboard.writeText(value)
      .then(() => {
        // 提示用户复制成功
        ElMessage.success('已复制~');
      })
      .catch(err => {
        ElMessage.error('复制失败，请重试！');
        console.error('复制失败:', err);
      });
};

/** 获取班级学生列表 */
function getStuList(value) {
  getClassStuPublishList(value).then(res=>{
    if (res.code === 200) {
      studentList.value = res.data.list
      queryParams.value.total = res.data.total
      queryParams.value.pageNum = res.data.pageNum
      queryParams.value.pageSize = res.data.pageSize
    }
  })
}

/** 学生作业详情 */
function handleStuHomeWork(rowValue) {
  getTaskArticleInfo(taskInfoId).then(taskArticleInfoRes=>{
    let resValue = taskArticleInfoRes.data
    // console.log('学生作业详情===')
    // console.log(resValue)
    articleTaskQuestion.value.articleId = resValue.articleId
    articleTaskQuestion.value.articleContent = resValue.articleContent
    articleTaskQuestion.value.questionList = resValue.questionList
    articleTaskQuestion.value.startTime = resValue.startTime
    articleTaskQuestion.value.endTime = resValue.endTime
    let taskPublishConditionQuery = {
      id: taskInfoId,
      classId: rowValue.classId,
      studentId: rowValue.studentId
    }
    getTaskPublishConditionForTea(taskPublishConditionQuery).then(taskPublishConditionRes=>{
      articleForTaskPreview.value.reset('详情', true, rowValue, articleTaskQuestion.value, taskPublishConditionRes.data)
    })
  })
}

/** 页面数跳转 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  getStuList(queryParams.value);
}
function initStuList() {
  getStuList(queryParams.value);
}

onMounted(() => {
  queryParams.value.classId = classId;
  queryParams.value.taskInfoId = taskInfoId;
  lowerGradeForm.value.classId = classId;
  getStuList(queryParams.value);
});
</script>

<style lang="scss" scoped>
.class_student_manage {
  padding: 10px;
  width: 100%;
  height: 100%;

  .table_container {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 235px);

    /* 设置表格 */
    :deep(.el-table) {
      flex: 1; /* 使表格占满可用空间 */
      overflow-y: auto; /* 允许纵向滚动 */
      margin-bottom: 10px;

    }

    /* 设置表头字体大小 */
    :deep(.el-table .el-table__header th) {
      font-size: 15px;
    }

    /* 设置每行值的内边距 */
    :deep(.el-table .el-table__body td) {
      padding: 15px;
    }
  }
}
</style>

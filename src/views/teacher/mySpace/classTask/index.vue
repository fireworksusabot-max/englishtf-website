<!--【教师】班级任务-->
<template>

  <div class="tea_class_task">
    <!-- 筛选条件-START -->
    <el-form ref="queryRef" :inline="true" :model="queryParams" label-width="68px">
      <el-form-item label="任务状态" prop="isDelete">
        <el-select v-model="queryParams.isPublish" clearable placeholder="任务状态" style="width: 160px;">
          <el-option
              v-for="dict in task_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="任务时间" prop="articleTypeUrl">
        <el-date-picker
            :style="{
                width: isMobile ? '100%' : '240px',
                '--el-date-editor-width': isMobile ? '100%' : '240px'
            }"
            v-model="searchDateRange"
            end-placeholder="结束日期"
            range-separator="-"
            start-placeholder="开始日期"
            type="daterange"
            value-format="YYYY-MM-DD"
        ></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button icon="Search" type="primary" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <!--<el-button :disabled="selectedTaskIds.length === 0" icon="Delete" style="margin-bottom: 5px" type="danger">多选删除</el-button>-->
    <!-- 筛选条件-END -->

    <!-- PC端_任务表格-START -->
    <!--<el-table :data="taskList" border height="72vh" style="width: 100%" @selection-change="handleSelectionChange">-->
    <el-table v-if="isDesktop" :data="taskList" border height="68vh" style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column align="center" type="selection" width="55"/>
      <el-table-column align="center" fixed="left" label="任务" prop="isDelete" width="460">
        <template #default="scope">
          <el-row>
            <el-col :span="6" class="image-container">
              <el-row>
                <img v-if="scope.row.taskAvatar" :src="scope.row.taskAvatar" style="width: 88px; height: 88px; ">
                <img v-else :src="defAva" style="width: 88px; height: 88px; ">
              </el-row>
            </el-col>
            <el-col :span="18">
              <el-row><span class="task_title">{{ scope.row.taskName }}</span></el-row>
              <el-row><span class="task_description" v-html="scope.row.taskDescription"></span></el-row>
            </el-col>
          </el-row>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="left" label="任务状态" prop="taskType" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.isPublish === 1" type="primary">进行中</el-tag>
          <el-tag v-else-if="scope.row.isPublish === 0" type="info">未发布</el-tag>
          <el-tag v-else-if="scope.row.isPublish === 2" type="danger">已结束</el-tag>
        </template>
      </el-table-column>
      <!--<el-table-column prop="className" align="center" label="班级" width="130" />-->
      <!--<el-table-column align="center" label="爱好" prop="classGroup" width="130">-->
      <!--  <template #default="scope">-->
      <!--    <el-tag>{{ scope.row.classGroup }}</el-tag>-->
      <!--  </template>-->
      <!--</el-table-column>-->
      <el-table-column align="center" label="开始时间" prop="startTime" width="200" />
      <el-table-column align="center" label="结束时间" prop="endTime" width="200" />
      <el-table-column align="center" fixed="right" label="操作" >
        <template #default="scope">
          <el-button link type="primary" @click="handleStuCondition(scope.row)">成员完成情况</el-button>
          <el-button link type="primary" @click="handleEdit(scope.row)">编辑任务</el-button>
          <!--<el-button link type="primary" @click="handlePreView(scope.row)">预览</el-button>-->
          <!--<el-button link type="success" @click="handleStuAnalyse(scope.row)">学情分析</el-button>-->
          <el-button link type="danger" @click="handleRowDel(scope.row)">删除任务</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- PC端_任务表格-END -->

    <!-- iPad端_任务表格-START -->
    <el-table v-if="isTablet" :data="taskList" border height="68vh" style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column align="center" type="selection" width="55"/>
      <el-table-column align="center" fixed="left" label="任务" prop="isDelete" width="280">
        <template #default="scope">
          <el-row>
            <el-col :span="10" class="image-container">
              <el-row>
                <img v-if="scope.row.taskAvatar" :src="scope.row.taskAvatar" style="width: 88px; height: 88px; ">
                <img v-else :src="defAva" style="width: 88px; height: 88px; ">
              </el-row>
            </el-col>
            <el-col :span="14">
              <el-row><span class="task_title">{{ scope.row.taskName }}</span></el-row>
              <el-row><span class="task_description" v-html="scope.row.taskDescription"></span></el-row>
            </el-col>
          </el-row>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="left" label="任务状态" prop="taskType" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.isPublish === 1" type="primary">进行中</el-tag>
          <el-tag v-else-if="scope.row.isPublish === 0" type="info">未发布</el-tag>
          <el-tag v-else-if="scope.row.isPublish === 2" type="danger">已结束</el-tag>
        </template>
      </el-table-column>
      <el-table-column align="center" label="开始时间" prop="startTime" width="200" />
      <el-table-column align="center" label="结束时间" prop="endTime" width="200" />
      <el-table-column align="center" fixed="right" label="操作" width="100">
        <template #default="scope">
          <el-button link type="primary" @click="handleStuCondition(scope.row)">成员完成情况</el-button>
          <el-button link type="primary" @click="handleEdit(scope.row)">编辑任务</el-button>
          <!--<el-button link type="primary" @click="handlePreView(scope.row)">预览</el-button>-->
          <!--<el-button link type="success" @click="handleStuAnalyse(scope.row)">学情分析</el-button>-->
          <el-button link type="danger" @click="handleRowDel(scope.row)">删除任务</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- iPad端_任务表格-END -->

    <!-- 移动端_任务表格-START -->
      <el-table
          v-if="isMobile"
          :data="taskList"
          border
          height="68vh"
          width="82vw"
          @selection-change="handleSelectionChange"
      >
        <el-table-column align="center" type="selection" width="55"/>
        <el-table-column align="center" label="任务" prop="isDelete" width="200">
          <template #default="scope">
            <el-row>
              <el-col :span="12" class="image-container">
                <el-row>
                  <img v-if="scope.row.taskAvatar" :src="scope.row.taskAvatar" style="width: 80px; height: 80px; ">
                  <img v-else :src="defAva" style="width: 88px; height: 88px; ">
                </el-row>
              </el-col>
              <el-col :span="12">
                <el-row><span class="task_title">{{ scope.row.taskName }}</span></el-row>
                <el-row><span class="task_description" v-html="scope.row.taskDescription"></span></el-row>
              </el-col>
            </el-row>
          </template>
        </el-table-column>
        <el-table-column align="center" label="任务状态" prop="taskType" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.isPublish === 1" type="primary">进行中</el-tag>
            <el-tag v-else-if="scope.row.isPublish === 0" type="info">未发布</el-tag>
            <el-tag v-else-if="scope.row.isPublish === 2" type="danger">已结束</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" label="开始时间" prop="startTime" width="150" />
        <el-table-column align="center" label="结束时间" prop="endTime" width="150" />
        <el-table-column align="center" fixed="right" label="操作" width="70">
          <template #default="scope">
            <el-button link style="white-space: normal; line-height: 1.2; padding: 0 5px;" type="primary" @click="handleStuCondition(scope.row)">成员完成情况</el-button>
            <el-button link type="primary" @click="handleEdit(scope.row)">编辑任务</el-button>
            <el-button link type="danger" @click="handleRowDel(scope.row)">删除任务</el-button>
          </template>
        </el-table-column>
      </el-table>
    <!-- 移动端_任务表格-END -->



    <!-- 非移动端_任务表格分页-START -->
    <el-pagination
        v-if="!isMobile"
        v-show="queryParams.total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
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
        :page-count="queryParams.pageNum>3? 3:queryParams.pageNum"
        :total="queryParams.total"
        layout="total, sizes, prev, next"
        style="margin-top: 6px"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 移动端_任务表格分页-END -->

    <!--学生情况-START-->
    <EditStuTaskPublishDialog ref="editStuTaskPublishDialog"/>
    <!--学生情况-END-->

    <!-- 任务编辑-START -->
    <EditClassTaskDialog ref="editClassTaskDialog"/>
    <!-- 任务编辑-END -->

    <!-- 任务预览-START -->
    <ArticleForTaskPreview ref="articleForTaskPreview" />
    <!-- 任务预览-END -->

    <!-- 任务删除-START -->
    <DeleteClassTaskDialog @refreshTaskList="getTaskList" ref="deleteClassTaskDialog"/>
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

import EditClassTaskDialog from './EditClassTaskDialog.vue';
import DeleteClassTaskDialog from './DeleteClassTaskDialog.vue';
import ArticleForTaskPreview from './ArticleForTaskPreview.vue';
import {useRoute, useRouter} from 'vue-router';
import {getTaskInfoList} from "@/api/task/taskInfoController.js";
import defAva from '@/assets/images/profile.jpg';
import useTaskInfoStore from "@/store/modules/taskInfo.js";
import {getArticleInfo} from "../../../../api/article/articleInfo.js";
import {getTaskPublishConditionList} from "@/api/task/taskPublishController.js";

const route = useRoute();
const router = useRouter();
const queryParams = ref({
  id: "",
  classId: route.params.classId,
  startTime: "",
  endTime: "",
  total: 0,
  pageNum: 1,
  pageSize: 10,
  isPublish: "",
});
const taskList = ref([]);
const editStuTaskPublishDialog = ref();
const editClassTaskDialog = ref();
const articleForTaskPreview = ref();
const deleteClassTaskDialog = ref();
const taskInfoStore = useTaskInfoStore();
const selectedTaskIds = ref([])
const stuConditionReq = ref({
  pageNum: '',
  pageSize: '',
  id: '',
  classId: '',
  studentId: '',
  taskStatus: '',
  submitTime: '',
});
const task_status = ref([
  {value: 1, label: '进行中'},
  {value: 2, label: '已结束'}
])
const searchDateRange = ref([])
// 多选
function handleSelectionChange(selectedRows) {
  selectedTaskIds.value = selectedRows.map(row => row.id);

}
/** 学生情况 */
function handleStuCondition(row) {
  router.push(
      {
        path: '/teacher/mySpace/classGroupManage/classTask/' + row.classId +'/'+ row.id
      }
  );
}

/** 搜索 */
function handleQuery() {
  queryParams.value.startTime = searchDateRange.value?.[0] ?? "";
  queryParams.value.endTime = searchDateRange.value?.[1] ?? "";
  getTaskList();
}

/** 重置搜索 */
function resetQuery() {
  queryParams.value.isPublish = "";
  queryParams.value.startTime = "";
  queryParams.value.endTime = "";
  searchDateRange.value = [];
  getTaskList();
}

/** 分页 */
function handleSizeChange(val) {
  queryParams.value.pageSize = val;
  getTaskList();
}

function handleCurrentChange(val) {
  queryParams.value.pageNum = val;
  getTaskList();
}

/** 编辑 */
function handleEdit(row) {
  taskInfoStore.setTaskInfo(row)
  editClassTaskDialog.value.reset('任务详情', '更新任务', true, row);
}

/** 预览任务详情 */
// function handlePreView(row) {
//   getArticleInfo(row.articleId).then(res => {
//     articleForTaskPreview.value.reset('任务详情', true, res.data, row.questionList);
//   })
// }

// /** 学情分析 */
// function handleStuAnalyse(row) {
//
// }

/** 任务删除 */
function handleRowDel(row) {
  deleteClassTaskDialog.value.reset('任务删除', '删除任务', true, row);
}

/** 获取任务列表 */
function getTaskList() {
  getTaskInfoList(queryParams.value).then(res=>{
    taskList.value = res.rows.map(item => {
      // 获取当前时间
      const now = new Date();
      // 获取任务结束时间
      const endTime = new Date(item.endTime);

      // 如果结束时间已过期，将isPublish设为2
      if (endTime < now) {
        return {
          ...item,
          isPublish: 2
        };
      }
      return item;
    })
    queryParams.value.total = res.total
  })

}

// 监听 classId 的变化，当变化时重新获取任务列表
watch(() => route.params.classId, (newClassId, oldClassId) => {
  if (newClassId !== oldClassId) {
    // console.log(`classId changed from ${oldClassId} to ${newClassId}`);
    queryParams.value.classId = newClassId;  // 更新查询参数中的 classId
    getTaskList();  // 重新获取任务列表
  }
}, { immediate: true });  // immediate: true 让 watch 在组件加载时立即执行一次

onMounted(() => {
  getTaskList();
})
</script>

<style lang="scss" scoped>
.tea_class_task {
  width: 100%;
  height: 100%;
  padding: 10px;
}

/* 任务图片 */
.image-container {
  display: flex;
  align-items: center; /* 垂直居中 */
}

/* 任务标题 */
.task_title {
  cursor: pointer;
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
  cursor: pointer;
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

</style>

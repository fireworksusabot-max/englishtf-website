<!--【学生】个人班级任务-->
<template>
  <!--PC端_班级任务_START-->
  <div v-if="isDesktop" class="tea_class_task">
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
    <!--<el-button icon="Delete" style="margin-bottom: 5px" type="danger">多选删除</el-button>-->
    <!-- 筛选条件-END -->

    <!-- 任务表格-START -->
    <!--<el-table :data="taskList" border height="72vh" style="width: 100%" @selection-change="handleSelectionChange">-->
    <el-table :data="taskList" border height="68vh" style="width: 100%"
              :row-class-name="tableRowClassName"
              @selection-change="handleSelectionChange">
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
      <el-table-column align="center" fixed="left" label="作业状态" prop="taskType" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.taskStatus === 1" type="primary">已提交</el-tag>
          <el-tag v-else-if="scope.row.taskStatus === 0" type="info">未提交</el-tag>
          <el-tag v-else-if="scope.row.taskStatus === 2" type="danger">已评阅</el-tag>
        </template>
      </el-table-column>
      <el-table-column align="center" label="开始时间" prop="startTime" width="200" />
      <el-table-column align="center" label="结束时间" prop="endTime" width="200" />
      <el-table-column align="center" fixed="right" label="操作" >
        <template #default="scope">
          <el-button link type="primary" @click="handlePreView(scope.row)">详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 任务表格-END -->

    <!-- 任务表格分页-START -->
    <el-pagination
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
    <!-- 任务表格分页-END -->

    <!--&lt;!&ndash;学生情况-START&ndash;&gt;-->
    <!--<EditStuTaskPublishDialog ref="editStuTaskPublishDialog"/>-->
    <!--&lt;!&ndash;学生情况-END&ndash;&gt;-->

    <!--&lt;!&ndash; 任务编辑-START &ndash;&gt;-->
    <!--<EditClassTaskDialog ref="editClassTaskDialog"/>-->
    <!--&lt;!&ndash; 任务编辑-END &ndash;&gt;-->

    <!-- 任务预览-START -->
    <ArticleForTask ref="articleForTaskPreview" @call-handle-get-task-info="handlePreView" @call-get-task-list-dialog="getTaskList"/>
    <!-- 任务预览-END -->

    <!--&lt;!&ndash; 任务删除-START &ndash;&gt;-->
    <!--<DeleteClassTaskDialog @refreshTaskList="getTaskList" ref="deleteClassTaskDialog"/>-->
    <!--&lt;!&ndash; 任务删除-END &ndash;&gt;-->
  </div>
  <!--PC端_班级任务_END-->

  <!--iPad端_班级任务_START-->
  <div v-else-if="isTablet" class="tea_class_task">
    <!-- 筛选条件-START -->
    <el-form ref="queryRef" :inline="true" :model="queryParams" label-width="9vw" label-position="left">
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
    <!-- 筛选条件-END -->

    <!-- 任务表格-START -->
    <el-table :data="taskList" border height="68vh" style="width: 90vw"
              :row-class-name="tableRowClassName"
              @selection-change="handleSelectionChange">
      <el-table-column align="center" type="selection" width="40"/>
      <el-table-column align="center" fixed="left" label="任务" prop="isDelete">
        <template #default="scope">
          <el-row>
            <el-col :span="10" class="image-container">
              <el-row>
                <img v-if="scope.row.taskAvatar" :src="scope.row.taskAvatar" style="width: 68px; height: 68px; ">
                <img v-else :src="defAva" style="width: 68px; height: 68px; ">
              </el-row>
            </el-col>
            <el-col :span="14">
              <el-row><span class="task_title">{{ scope.row.taskName }}</span></el-row>
              <el-row><span class="task_description" v-html="scope.row.taskDescription"></span></el-row>
            </el-col>
          </el-row>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="left" label="作业状态" prop="taskType" width="81">
        <template #default="scope">
          <el-tag v-if="scope.row.taskStatus === 1" type="primary">已提交</el-tag>
          <el-tag v-else-if="scope.row.taskStatus === 0" type="info">未提交</el-tag>
          <el-tag v-else-if="scope.row.taskStatus === 2" type="danger">已评阅</el-tag>
        </template>
      </el-table-column>
      <el-table-column align="center" label="开始时间" prop="startTime" width="100" />
      <el-table-column align="center" label="结束时间" prop="endTime" width="100" />
      <el-table-column align="center" fixed="right" label="操作" width="59">
        <template #default="scope">
          <el-button link type="primary" @click="handlePreView(scope.row)">详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 任务表格-END -->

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
        layout="total,prev, pager, next"
        style="margin-top: 6px"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 移动端_任务表格分页-END -->

    <!--&lt;!&ndash;学生情况-START&ndash;&gt;-->
    <!--<EditStuTaskPublishDialog ref="editStuTaskPublishDialog"/>-->
    <!--&lt;!&ndash;学生情况-END&ndash;&gt;-->

    <!--&lt;!&ndash; 任务编辑-START &ndash;&gt;-->
    <!--<EditClassTaskDialog ref="editClassTaskDialog"/>-->
    <!--&lt;!&ndash; 任务编辑-END &ndash;&gt;-->

    <!-- 任务预览-START -->
    <ArticleForTask ref="articleForTaskPreview" @call-handle-get-task-info="handlePreView" @call-get-task-list-dialog="getTaskList"/>
    <!-- 任务预览-END -->

    <!--&lt;!&ndash; 任务删除-START &ndash;&gt;-->
    <!--<DeleteClassTaskDialog @refreshTaskList="getTaskList" ref="deleteClassTaskDialog"/>-->
    <!--&lt;!&ndash; 任务删除-END &ndash;&gt;-->
  </div>
  <!--iPad端_班级任务_END-->

  <!--移动端_班级任务_START-->
  <div v-else class="tea_class_task">

    <el-row style="border: 1px solid #dadada; border-radius: 4px; height: 8vh">
      <el-col :span="6" style="display: flex; align-items: center;">
        <h4 style="margin: 0 0 0 2vw;">My Tasks</h4>
      </el-col>
      <el-col :span="17" style="display: flex; align-items: center; justify-content: flex-end;">
        <el-select v-model="queryParams.classId" v-if="menuClassList.length > 0" clearable size="small" :placeholder="activateClassTaskName"
                   style="width: 50vw; margin-right: 2vw">
          <el-option
              v-for="(item,index)  in menuClassList"
              :key="index"
              :label="item.className"
              :value="item.classId"
              @click="onActiveTaskClassMenuItem"
          />
        </el-select>
        <el-select v-else v-model="queryParams.classId"  clearable size="small" placeholder="请选择"
                   style="width: 50vw; margin-right: 2vw">
          <el-option
              v-for="(item,index)  in menuClassList"
              :key="index"
              :label="item.className"
              :value="item.classId"
              @click="onActiveTaskClassMenuItem"
          />
        </el-select>
      </el-col>
    </el-row>

    <el-row justify="center" style="padding: 0 2vw 0 2vw">
      <el-col :span="24">
        <el-tabs
            @tab-click="onClickTabPane"
            v-model="activeMobileTabName">
          <el-tab-pane v-for="(item, index) in mobileTabsValue"
                       :label="item.label"
                       :name="item.value"
                       :key="item.value"
          >
            <el-row>
              <el-col :span="24">
                <div class="task-list-container">
                  <div
                      v-if="taskList.length > 0"
                      v-for="(item, index) in taskList"
                      :key="index"
                      class="task-item"
                      @click="handlePreView(item)"
                  >
                    <!-- 任务卡片 -->
                    <div :class="['task-card', { 'task-ended': item.isPublish === 2 }]">
                      <!-- 头部信息 -->
                      <div class="task-header">
                        <div class="avatar-wrapper">
                          <img
                              :src="item.taskAvatar || defAva"
                              alt="任务头像"
                              class="task-avatar"
                          >
                        </div>

                        <div class="task-content">
                          <div class="title-row">
                            <h3 :class="['task-title', { 'ended': item.isPublish === 2 }]">
                              {{ item.taskName }}
                              <span v-if="item.isPublish === 2" class="ended-badge">已结束</span>
                            </h3>
                            <span
                                :class="['status-tag', getStatusClass(item.taskStatus)]"
                            >
                {{ getStatusText(item.taskStatus) }}
              </span>
                          </div>
                          <p class="task-description" v-html="item.taskDescription"></p>
                        </div>
                      </div>

                      <!-- 时间信息区域 -->
                      <div :class="['time-section', { 'ended': item.isPublish === 2 }]">
                        <div class="time-row">
                          <div class="time-item">
                            <div :class="['time-dot', 'start-dot', { 'ended': item.isPublish === 2 }]"></div>
                            <div class="time-info">
                              <span class="time-label">开始时间</span>
                              <span class="time-value">{{ item.startTime }}</span>
                            </div>
                          </div>

                          <div :class="['time-divider', { 'ended': item.isPublish === 2 }]"></div>

                          <div class="time-item">
                            <div :class="['time-dot', 'end-dot', { 'ended': item.isPublish === 2 }]"></div>
                            <div class="time-info">
                              <span class="time-label">结束时间</span>
                              <span class="time-value">{{ item.endTime }}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <!-- 操作按钮 -->
                      <div class="action-section">
                        <!--<button :class="['detail-button', { 'ended': item.isPublish === 2 }]" :disabled="item.isPublish === 2" @click="handlePreView(item)">-->
                        <button :class="['detail-button', { 'ended': item.isPublish === 2 }]">
                          <svg v-if="item.isPublish === 2" class="button-icon" viewBox="0 0 24 24" fill="none">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2"/>
                          </svg>
                          <svg v-else class="button-icon" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                            <path d="M20.188 10.934c.388.472.624 1.05.624 1.66 0 .61-.236 1.188-.624 1.66C18.969 15.814 15.746 18 12 18s-6.969-2.186-8.188-3.746A2.5 2.5 0 0 1 3.188 12.594C4.407 11.034 7.631 9 12 9s7.593 2.034 8.188 2.934z" stroke="currentColor" stroke-width="2"/>
                          </svg>
                          {{ item.isPublish === 2 ? '任务已结束' : '查看详情' }}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div v-else style="height: 100%">
                    <el-empty description="No Data"></el-empty>
                  </div>
                </div>
              </el-col>
            </el-row>
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>

    <!-- 筛选条件-START -->
    <!--<el-form ref="queryRef" :inline="true" :model="queryParams" label-width="68px">-->
    <!--  <el-form-item label="任务状态" prop="isDelete">-->
    <!--    <el-select v-model="queryParams.isPublish" clearable placeholder="任务状态" style="width: 160px;">-->
    <!--      <el-option-->
    <!--          v-for="dict in task_status"-->
    <!--          :key="dict.value"-->
    <!--          :label="dict.label"-->
    <!--          :value="dict.value"-->
    <!--      />-->
    <!--    </el-select>-->
    <!--  </el-form-item>-->
    <!--  <el-form-item label="任务时间" prop="articleTypeUrl">-->
    <!--    <el-date-picker-->
    <!--        v-model="searchDateRange"-->
    <!--        end-placeholder="结束日期"-->
    <!--        range-separator="-"-->
    <!--        start-placeholder="开始日期"-->
    <!--        type="daterange"-->
    <!--        value-format="YYYY-MM-DD"-->
    <!--    ></el-date-picker>-->
    <!--  </el-form-item>-->
    <!--  <el-form-item>-->
    <!--    <el-button icon="Search" type="primary" @click="handleQuery">搜索</el-button>-->
    <!--    <el-button icon="Refresh" @click="resetQuery">重置</el-button>-->
    <!--  </el-form-item>-->
    <!--</el-form>-->
    <!-- 筛选条件-END -->

    <!-- 任务表格-START -->
    <!--<el-table :data="taskList" border height="68vh" style="width: 90vw"-->
    <!--          :row-class-name="tableRowClassName"-->
    <!--          @selection-change="handleSelectionChange">-->
    <!--  <el-table-column align="center" type="selection" width="55"/>-->
    <!--  <el-table-column align="center" fixed="left" label="任务" prop="isDelete" width="100">-->
    <!--    <template #default="scope">-->
    <!--      <el-row>-->
    <!--        <el-col :span="6" class="image-container">-->
    <!--          <el-row>-->
    <!--            <img v-if="scope.row.taskAvatar" :src="scope.row.taskAvatar" style="width: 48px; height: 48px; ">-->
    <!--            <img v-else :src="defAva" style="width: 48px; height: 48px; ">-->
    <!--          </el-row>-->
    <!--        </el-col>-->
    <!--        <el-col :span="18">-->
    <!--          <el-row><span class="task_title">{{ scope.row.taskName }}</span></el-row>-->
    <!--          <el-row><span class="task_description" v-html="scope.row.taskDescription"></span></el-row>-->
    <!--        </el-col>-->
    <!--      </el-row>-->
    <!--    </template>-->
    <!--  </el-table-column>-->
    <!--  <el-table-column align="center" fixed="left" label="作业状态" prop="taskType" width="100">-->
    <!--    <template #default="scope">-->
    <!--      <el-tag v-if="scope.row.taskStatus === 1" type="primary">已提交</el-tag>-->
    <!--      <el-tag v-else-if="scope.row.taskStatus === 0" type="info">未提交</el-tag>-->
    <!--      <el-tag v-else-if="scope.row.taskStatus === 2" type="danger">已评阅</el-tag>-->
    <!--    </template>-->
    <!--  </el-table-column>-->
    <!--  <el-table-column align="center" label="开始时间" prop="startTime" width="200" />-->
    <!--  <el-table-column align="center" label="结束时间" prop="endTime" width="200" />-->
    <!--  <el-table-column align="center" fixed="right" label="操作" >-->
    <!--    <template #default="scope">-->
    <!--      <el-button link type="primary" @click="handlePreView(scope.row)">详情</el-button>-->
    <!--    </template>-->
    <!--  </el-table-column>-->
    <!--</el-table>-->
    <!-- 任务表格-END -->

    <!-- 任务表格分页-START -->
    <!--<el-pagination-->
    <!--    v-show="queryParams.total > 0"-->
    <!--    :current-page="queryParams.pageNum"-->
    <!--    :page-size="queryParams.pageSize"-->
    <!--    :page-sizes="[10,20,50]"-->
    <!--    :total="queryParams.total"-->
    <!--    layout="total, sizes, prev, pager, next, jumper"-->
    <!--    style="margin-top: 6px"-->
    <!--    @size-change="handleSizeChange"-->
    <!--    @current-change="handleCurrentChange"-->
    <!--/>-->
    <!-- 任务表格分页-END -->

    <!--&lt;!&ndash;学生情况-START&ndash;&gt;-->
    <!--<EditStuTaskPublishDialog ref="editStuTaskPublishDialog"/>-->
    <!--&lt;!&ndash;学生情况-END&ndash;&gt;-->

    <!--&lt;!&ndash; 任务编辑-START &ndash;&gt;-->
    <!--<EditClassTaskDialog ref="editClassTaskDialog"/>-->
    <!--&lt;!&ndash; 任务编辑-END &ndash;&gt;-->

    <!-- 任务预览-START -->
    <ArticleForTask ref="articleForTaskPreview" @call-handle-get-task-info="handlePreView" @call-get-task-list-dialog="getTaskList"/>
    <!-- 任务预览-END -->

    <!--&lt;!&ndash; 任务删除-START &ndash;&gt;-->
    <!--<DeleteClassTaskDialog @refreshTaskList="getTaskList" ref="deleteClassTaskDialog"/>-->
    <!--&lt;!&ndash; 任务删除-END &ndash;&gt;-->
  </div>
  <!--移动端_班级任务_END-->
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


const activeMobileTabName = ref(0)

// const mobileTabsValue = ref([
//   {
//     key: 'All',
//     label: 'All',
//     title: 'All',
//   },
//   {
//     key: 'Pending',
//     label: '待完成',
//     title: '待完成',
//   },
//   {
//     key: 'Completed',
//     label: '已完成',
//     title: '已完成',
//   },
//   {
//     key: 'Overdue',
//     label: '已逾期',
//     title: '已逾期',
//   }
// ])
const menuClassList = ref([]);
const classInfoList = ref([]);
const activeClassTask = ref();
const activateClassTaskName = ref('');

/** 点击具体的班级任务类型 */
function onClickTabPane(tab) {
  if (tab.props.name === 0){
    queryParams.value.isPublish = ''
  } else {
    queryParams.value.isPublish = tab.props.name
  }
  handleQuery()
}


/** 点击具体班级任务的menuItem */
function onActiveTaskClassMenuItem() {
  getTaskList()
}


/** 学生获取个人的班级信息 */
function getStuClassInfoList() {
  getPersonClassList().then(res => {
    menuClassList.value = res.rows
    classInfoList.value = res.rows
    if (menuClassList.value.length > 0) {
      console.log(classInfoList.value[0].className)
      queryParams.value.classId =  classInfoList.value[0].classId
      activateClassTaskName.value = classInfoList.value[0].className
      onActiveTaskClassMenuItem()
    }
  })
}


const props = defineProps({
  taskList: {
    type: Array,
    default: () => []
  },
  defAva: {
    type: String,
    default: ''
  }
})

// 获取状态样式类
const getStatusClass = (status) => {
  const statusMap = {
    0: 'pending',    // 未提交
    1: 'submitted',  // 已提交
    2: 'reviewed'    // 已评阅
  }
  return statusMap[status] || 'pending'
}

// 获取状态文字
const getStatusText = (status) => {
  const textMap = {
    0: '未提交',
    1: '已提交',
    2: '已评阅'
  }
  return textMap[status] || '未知状态'
}



import ArticleForTask from './ArticleForTask.vue';
import {useRoute, useRouter} from 'vue-router';
import {getPersonTaskInfoList, getTaskInfoList} from "../../../api/task/taskInfoController.js";
import defAva from '@/assets/images/profile.jpg';
import useTaskInfoStore from "@/store/modules/taskInfo.js";
import {getTaskPublishArticleStu} from "../../../api/task/taskPublishController.js";
import useArticleInfoStore from "../../../store/modules/articleInfo.js";
import {ref} from "vue";
import {getPersonClassList} from "../../../api/teacher/classManage/classInfoController.js";

const articleInfoStore = useArticleInfoStore();
const route = useRoute();
const router = useRouter();
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  total: 0,
  id: "",
  classId: route.params.classId,
  questionAnswerList: '',
  startTime: "",
  endTime: "",
  isPublish: "",
});
const taskList = ref([]);
const editStuTaskPublishDialog = ref();
const editClassTaskDialog = ref();
const articleForTaskPreview = ref();
const deleteClassTaskDialog = ref();
const taskInfoStore = useTaskInfoStore();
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
const mobileTabsValue = ref([{ value: 0, label: 'All' }, ...task_status.value]);
const searchDateRange = ref([])

/** 任务状态table CSS显示[已结束:灰色透明] */
function tableRowClassName({ row,rowIndex }) {
  if (row.isPublish === 2) {
    return 'ended-task-row';
  }
  return '';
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
  handleQuery();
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
function handlePreView(row) {
  let req = {
    taskInfoId: row.id,
    classId: row.classId
  }
  getTaskPublishArticleStu(req).then(res => {
    articleInfoStore.setArticleInfo(res.data);
    const now = new Date();
    // 获取任务结束时间
    const endTime = res.data.endTime;
    if (res.data.isPublish === 2 || endTime < now) {
      articleForTaskPreview.value.reset('任务详情', true,'', res.data, row,true);
    }else {
      articleForTaskPreview.value.reset('任务详情', true,'', res.data, row,false);
    }

  })
}

/** 学情分析 */
function handleStuAnalyse(row) {

}

/** 任务删除 */
function handleRowDel(row) {
  deleteClassTaskDialog.value.reset('任务删除', '删除任务', true, row);
}

/** 获取任务列表 */
function getTaskList() {
  getPersonTaskInfoList(queryParams.value).then(res=>{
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
  getStuClassInfoList()
  if (isMobile) {
    getTaskList();
  }


})
</script>

<style lang="scss" scoped>
.task-list-container {
  padding: 16px;
  background: #f8f9fb;
}

.task-item {
  margin-bottom: 16px;
}

.task-card {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(64, 158, 255, 0.08);
  border: 1px solid rgba(64, 158, 255, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(64, 158, 255, 0.15);
  border-color: rgba(64, 158, 255, 0.2);
}

/* 头部区域 */
.task-header {
  padding: 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.avatar-wrapper {
  flex-shrink: 0;
}

.task-avatar {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid rgba(64, 158, 255, 0.1);
  transition: all 0.3s ease;
}

.task-avatar:hover {
  border-color: #409EFF;
  transform: scale(1.05);
}

.task-content {
  flex: 1;
  min-width: 0;
}

.title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  gap: 12px;
}

.task-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  color: #2c3e50;
  line-height: 1.4;
  flex: 1;
  min-width: 0;
  word-break: break-word;
}

.status-tag {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.status-tag.pending {
  background: #f5f5f5;
  color: #909399;
}

.status-tag.submitted {
  background: rgba(64, 158, 255, 0.1);
  color: #409EFF;
}

.status-tag.reviewed {
  background: rgba(103, 194, 58, 0.1);
  color: #67C23A;
}

.task-description {
  margin: 0;
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 时间区域 */
.time-section {
  background: linear-gradient(135deg, #f8fafe 0%, #f3f7ff 100%);
  border-top: 1px solid rgba(64, 158, 255, 0.08);
  padding: 16px 20px;
}

.time-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.time-item {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.time-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.start-dot {
  background: #409EFF;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.2);
}

.end-dot {
  background: #67C23A;
  box-shadow: 0 0 0 3px rgba(103, 194, 58, 0.2);
}

.time-divider {
  width: 40px;
  height: 2px;
  background: linear-gradient(to right, #409EFF, #67C23A);
  border-radius: 2px;
  margin: 0 16px;
}

.time-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.time-label {
  font-size: 11px;
  color: #909399;
  font-weight: 500;
}

.time-value {
  font-size: 13px;
  color: #2c3e50;
  font-weight: 600;
}

/* 操作区域 */
.action-section {
  padding: 16px 20px 20px 20px;
}

.detail-button {
  width: 100%;
  background: #409EFF;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  outline: none;
}

.detail-button:hover {
  background: #337ecc;
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
}

.detail-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);
}

.button-icon {
  width: 16px;
  height: 16px;
}

/* 任务结束状态样式 */
.task-card.task-ended {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border: 1px solid #dee2e6;
  position: relative;
  overflow: hidden;
}

.task-card.task-ended::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #6c757d, #adb5bd);
}

.task-card.task-ended:hover {
  transform: none;
  box-shadow: 0 2px 8px rgba(108, 117, 125, 0.15);
}

.task-title.ended {
  color: #6c757d;
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
}

.ended-badge {
  background: #6c757d;
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 8px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.task-card.task-ended .task-description {
  color: #adb5bd;
}

.task-card.task-ended .task-avatar {
  filter: grayscale(50%);
  opacity: 0.8;
  border-color: #dee2e6;
}

.time-section.ended {
  background: linear-gradient(135deg, #f1f3f4 0%, #e8eaed 100%);
  border-top-color: #dee2e6;
}

.time-dot.ended {
  background: #6c757d !important;
  box-shadow: 0 0 0 3px rgba(108, 117, 125, 0.2) !important;
}

.time-divider.ended {
  background: #6c757d;
}

.task-card.task-ended .time-label {
  color: #adb5bd;
}

.task-card.task-ended .time-value {
  color: #6c757d;
}

.detail-button.ended {
  background: #6c757d;
  cursor: not-allowed;
  opacity: 0.8;
}

.detail-button.ended:hover {
  background: #6c757d;
  transform: none;
  box-shadow: none;
}

.detail-button.ended:active {
  transform: none;
  box-shadow: none;
}
@media (max-width: 768px) {
  .task-list-container {
    padding: 12px;
  }

  .task-header {
    padding: 16px;
    gap: 12px;
  }

  .task-avatar {
    width: 45px;
    height: 45px;
  }

  .task-title {
    font-size: 16px;
  }

  .time-row {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }

  .time-item {
    justify-content: flex-start;
  }

  .time-divider {
    width: 100%;
    height: 1px;
    margin: 0;
  }

  .action-section {
    padding: 12px 16px 16px 16px;
  }
}

/* 入场动画 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.task-item {
  animation: fadeInUp 0.4s ease forwards;
}

.task-item:nth-child(1) { animation-delay: 0s; }
.task-item:nth-child(2) { animation-delay: 0.1s; }
.task-item:nth-child(3) { animation-delay: 0.2s; }
.task-item:nth-child(4) { animation-delay: 0.3s; }


:deep(.el-table .ended-task-row) {
  background-color: rgba(108, 108, 108, 0.25) !important;
}

:deep(.el-table .ended-task-row td) {
  background-color: transparent !important;
}

.tea_class_task {
  width: 100%;
  height: 100%;
  padding: 10px;
  @media (max-width: 992px) {

  }

  @media (max-width: 768px) {
    padding: 0;
  }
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

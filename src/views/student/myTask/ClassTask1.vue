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
  <!--iPad端_班级任务_END-->

  <!--移动端_班级任务_START-->
  <div v-else class="tea_class_task">

    <el-row style="border: 1px solid #dadada; border-radius: 4px; height: 8vh">
      <el-col :span="6" style="display: flex; align-items: center;">
        <h4 style="margin: 0 0 0 2vw;">My Tasks</h4>
      </el-col>
      <el-col :span="18" style="display: flex; align-items: center; justify-content: flex-end;">
        <el-select v-model="queryParams.isPublish" clearable size="small" placeholder="班级任务"
                   style="width: 50vw; margin-right: 2vw">
          <el-option
              v-for="dict in task_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
          />
        </el-select>
      </el-col>
    </el-row>

    <el-row justify="center" style="padding: 0 2vw 0 2vw">
      <el-col :span="24">
        <el-tabs v-model="activeMobileTabName">
          <el-tab-pane v-for="(item, index) in mobileTabsValue"
                       :label="item.label"
                       :name="item.title"
                       :key="item.key">
            <el-row>
              <el-col :span="24">
                <el-card v-for="(item, index) in taskList" :key="index" style="margin-top: 1vh; border-radius: 4px; padding: 0 0 1vh 0">

                  <el-row style="display: flex; align-items: center;">
                    <!-- 左侧头像 -->
                    <el-col :span="5">
                      <div style="width: 100%;display: flex; justify-content: center; align-items: center;">
                        <img v-if="item.taskAvatar" :src="item.taskAvatar" style="width: 68px; height: 68px; ">
                        <img v-else :src="defAva" style="width: 68px; height: 68px; ">
                      </div>
                    </el-col>

                    <!-- 中间内容 -->
                    <el-col :span="11">
                      <el-row><h6 style="margin: 0;">{{item.taskName}}</h6></el-row>
                      <el-row><span style="font-size: 10px" v-html="item.taskDescription"></span></el-row>
                    </el-col>

                    <!-- 右侧详情 -->
                    <el-col :span="4">
                      <div style="width: 100%; display: flex; justify-content: center; align-items: center;">
                        <el-tag v-if="item.taskStatus === 1" type="primary">已提交</el-tag>
                        <el-tag v-else-if="item.taskStatus === 0" type="info">未提交</el-tag>
                        <el-tag v-else-if="item.taskStatus === 2" type="danger">已评阅</el-tag>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row style="border-left: 8px solid #667eea;border-radius: 8px; margin-top: 2vh">
                    <el-col :span="16">
                      <el-row>
                        <el-col :span="6"><span style="font-size: 12px">开始时间:</span></el-col>
                        <el-col :span="18"><span style="font-size: 12px">{{item.startTime}}</span></el-col>
                      </el-row>
                      <el-row>
                        <el-col :span="6"><span style="font-size: 12px">结束时间:</span></el-col>
                        <el-col :span="18"><span style="font-size: 12px">{{item.endTime}}</span></el-col>
                      </el-row>
                    </el-col>
                    <el-col :span="8"><el-button type="primary" size="small" style="width: 20vw">详情</el-button></el-col>
                  </el-row>
                </el-card>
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


const activeMobileTabName = ref('all')
const mobileTabsValue = ref([
  {
    key: 'all',
    label: 'All',
    title: 'All',
  },
  {
    key: 'Pending',
    label: '待完成',
    title: '待完成',
  },
  {
    key: 'Completed',
    label: '已完成',
    title: '已完成',
  },
  {
    key: 'Overdue',
    label: '已逾期',
    title: '已逾期',
  }
])
// 移动端_点击菜单项
function onMobileLeftItem({ key, item }) {
  articleTypeStore.cleanKeyWord()
  leftMobileSelectedKeys.value = [key];

  if (!item.isArticleType) {
    switch (key) {
        // 首页
      case 'home': {
        onLogo()
        break;
      }
        // 我的任务
      case 'myTasks': {
        router.push({path: "/student/myTask"});
        break;
      }
        // 消息
      case 'message': {
        onMessage()
        break;
      }
        // 加入
      case 'join': {
        onCode()
        break;
      }
        // 关于我们
      case 'about': {

        break;
      }
    }
  } else {
    // 文章类型
    const articleTypeItem = {
      articleTypeId: key,
      articleTypeName: item.isArticleType
    }
    onItem(articleTypeItem)
  }

}





import ArticleForTask from './ArticleForTask.vue';
import {useRoute, useRouter} from 'vue-router';
import {getPersonTaskInfoList, getTaskInfoList} from "../../../api/task/taskInfoController.js";
import defAva from '@/assets/images/profile.jpg';
import useTaskInfoStore from "@/store/modules/taskInfo.js";
import {getTaskPublishArticleStu} from "../../../api/task/taskPublishController.js";
import useArticleInfoStore from "../../../store/modules/articleInfo.js";
import {ref} from "vue";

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
  getTaskList();
})
</script>

<style lang="scss" scoped>

//:deep(.el-table .warning-row) {
//  --el-table-tr-bg-color: var(--el-color-warning-light-9);
//}
//:deep(.el-table .success-row) {
//  --el-table-tr-bg-color: var(--el-color-success-light-9);
//}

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

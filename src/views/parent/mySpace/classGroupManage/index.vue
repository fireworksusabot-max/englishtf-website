<!--【教师】-班组管理-->
<template>
  <!--PC端_班级列表-START-->
  <div v-if="isDesktop" class="class_group_manage">
    <!-- 班级事件按钮-START -->
    <el-row>

      <!--新建班级按钮-START-->
      <el-button type="primary" @click="handleAdd">
        <el-icon>
          <Plus/>
        </el-icon>
        <!--<span> 新建班级(仅限20个) </span>-->
        <span> 新建学习小组(仅限20个) </span>
      </el-button>
      <!--新建班级按钮-END-->

      <!--删除班级-START-->
      <!--<el-button-->
      <!--    :disabled="multiple"-->
      <!--    icon="Delete"-->
      <!--    plain-->
      <!--    type="danger"-->
      <!--    @click="handleDelete">-->
      <!--  &lt;!&ndash;<span> 批量删除班级 </span>&ndash;&gt;-->
      <!--  <span> 批量删除学习小组 </span>-->
      <!--</el-button>-->
      <!--删除班级-END-->
    </el-row>
    <!-- 班级事件按钮-END -->

    <!-- 班级列表-START -->
    <el-row class="table_container">
      <el-table :data="classList" border class="el_row_margin_top_10 el_table_fontsize_16"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <!--<el-table-column align="center" label="班级名称" prop="className" width="250"/>-->
        <el-table-column align="center" label="小组名称" prop="className" width="250"/>
        <!--<el-table-column align="center" label="班级Code" prop="classCode" width="180">-->
        <el-table-column align="center" label="小组Code" prop="classCode" width="180">
          <template #default="scope">
            <span>{{scope.row.classCode}}</span>
            <!-- 复制图标 -->
            <el-tooltip effect="dark" content="点击复制" placement="top">
              <el-button @click="copyToClipboard(scope.row.classCode)" type="text" class="copy-icon-button">
                <el-icon><DocumentCopy /></el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <!--<el-table-column align="center" label="学生人数" prop="studentNum" width="90"/>-->
        <el-table-column align="center" label="小组人数" prop="studentNum" width="90"/>
        <el-table-column align="center" label="创建人" prop="classTeacherName" width="160"/>
        <el-table-column align="center" label="创建时间" prop="createTime" width="204"/>
        <el-table-column align="center" fixed="right" label="操作">
          <template #default="scope">
            <!--<el-button link type="primary" @click="handleClassUpdate(scope.row)">编辑班级信息</el-button>-->
            <el-button link type="primary" @click="handleClassUpdate(scope.row)">编辑小组信息</el-button>
            <!--<el-button link type="success" @click="handleClassStuManage(scope.row.classId)">管理班级学生</el-button>-->
            <el-button link type="success" @click="handleClassStuManage(scope.row.classId)">管理小组成员</el-button>
            <!--<el-button link type="danger" @click="handleClassDel(scope.row)">删除班级</el-button>-->
            <el-button link type="danger" @click="handleClassDel(scope.row)">删除学习小组</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 班级列表-END -->

      <!-- 班级分页-START -->
      <el-pagination
          v-show="total > 0"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10,20]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
      <!-- 班级分页-END -->

      <!-- 添加或修改班级信息对话框 -->
      <AddAndEditClassDialog ref="addAndEditClassDialog" @call-get-class-list-dialog="getClassListDialog"/>
    </el-row>
  </div>
  <!--PC端_班级列表-END-->

  <!--iPad端_班级列表-START-->
  <div v-else-if="isTablet" class="class_group_manage">
    <!-- 班级事件按钮-START -->
    <el-row>
      <!--新建班级按钮-START-->
      <el-button type="primary" @click="handleAdd">
        <el-icon>
          <Plus/>
        </el-icon>
        <!--<span style="font-size: 16px"> 新建班级(仅限20个) </span>-->
        <span style="font-size: 16px"> 新建学习小组(仅限20个) </span>
      </el-button>
      <!--新建班级按钮-END-->

      <!--删除班级-START-->
      <!--<el-button-->
      <!--    :disabled="multiple"-->
      <!--    icon="Delete"-->
      <!--    plain-->
      <!--    type="danger"-->
      <!--    @click="handleDelete">-->
      <!--  <span style="font-size: 16px"> 批量删除班级 </span>-->
      <!--</el-button>-->
      <!--删除班级-END-->
    </el-row>
    <!-- 班级事件按钮-END -->

    <!-- 班级列表-START -->
    <el-row class="table_container">
      <el-table :data="classList" border
                height="68vh"
                style="width: 90vw"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="80"/>
        <!--<el-table-column align="center" label="班级名称" prop="className" width="240"/>-->
        <el-table-column align="center" label="小组名称" prop="className" width="240"/>
        <!--<el-table-column align="center" label="班级Code" prop="classCode" width="180">-->
        <el-table-column align="center" label="小组Code" prop="classCode" width="180">
          <template #default="scope">
            <span>{{scope.row.classCode}}</span>
            <!-- 复制图标 -->
            <el-tooltip effect="dark" content="点击复制" placement="top">
              <el-button @click="copyToClipboard(scope.row.classCode)" type="text" class="copy-icon-button">
                <el-icon><DocumentCopy /></el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column align="center" label="小组人数" prop="studentNum" width="90"/>
        <el-table-column align="center" label="创建人" prop="classTeacherName" width="100"/>
        <el-table-column align="center" label="创建时间" prop="createTime" width="186"/>
        <el-table-column align="center" fixed="right" label="操作" width="146">
          <template #default="scope">
            <!--<el-button link type="primary" @click="handleClassUpdate(scope.row)">编辑班级信息</el-button>-->
            <el-button link type="primary" @click="handleClassUpdate(scope.row)">编辑小组信息</el-button>
            <!--<el-button link type="success" @click="handleClassStuManage(scope.row.classId)">管理班级学生</el-button>-->
            <el-button link type="success" @click="handleClassStuManage(scope.row.classId)">管理小组成员</el-button>
            <!--<el-button link type="danger" @click="handleClassDel(scope.row)">删除班级</el-button>-->
            <el-button link type="danger" @click="handleClassDel(scope.row)">删除学习小组</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 班级列表-END -->

      <!-- 班级分页-START -->
      <el-pagination
          v-show="total > 0"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10,20]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
      <!-- 班级分页-END -->

      <!-- 添加或修改班级信息对话框 -->
      <AddAndEditClassDialog ref="addAndEditClassDialog" @call-get-class-list-dialog="getClassListDialog"/>
    </el-row>
    <!-- 班级列表-END -->

  </div>
  <!--iPad端_班级列表-END-->

  <!--移动端_班级列表-START-->
  <div v-else-if="isMobile" class="class_group_manage">
    <!-- 班级事件按钮-START -->
    <el-row>
      <!--新建班级按钮-START-->
      <el-button type="primary" @click="handleAdd">
        <el-icon>
          <Plus/>
        </el-icon>
        <!--<span style="font-size: 12px"> 新建班级(仅限20个) </span>-->
        <span style="font-size: 12px"> 新建学习小组(仅限20个) </span>
      </el-button>
      <!--新建班级按钮-END-->

      <!--删除班级-START-->
      <!--<el-button-->
      <!--    :disabled="multiple"-->
      <!--    icon="Delete"-->
      <!--    plain-->
      <!--    type="danger"-->
      <!--    @click="handleDelete">-->
      <!--  <span style="font-size: 12px"> 批量删除班级 </span>-->
      <!--</el-button>-->
      <!--删除班级-END-->
    </el-row>
    <!-- 班级事件按钮-END -->

    <!-- 班级列表-START -->
    <el-row class="table_container">
      <el-table :data="classList" border
                :header-cell-style="{ fontSize: '12px' }"
                height="68vh"
                style="width: 98vw"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="60"/>
        <!--<el-table-column align="center" label="班级名称" prop="className" width="100"/>-->
        <el-table-column align="center" label="小组名称" prop="className" width="100"/>
        <!--<el-table-column align="center" label="班级Code" prop="classCode" width="120">-->
        <el-table-column align="center" label="小组Code" prop="classCode" width="120">
          <template #default="scope">
            <span>{{scope.row.classCode}}</span>
            <!-- 复制图标 -->
            <el-tooltip effect="dark" content="点击复制" placement="top">
              <el-button @click="copyToClipboard(scope.row.classCode)" type="text" class="copy-icon-button">
                <el-icon><DocumentCopy /></el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <!--<el-table-column align="center" label="学生人数" prop="studentNum" width="80"/>-->
        <el-table-column align="center" label="小组人数" prop="studentNum" width="80"/>
        <el-table-column align="center" label="创建人" prop="classTeacherName" width="80"/>
        <el-table-column align="center" label="创建时间" prop="createTime" width="130"/>
        <el-table-column align="center" fixed="right" label="操作" width="134">
          <template #default="scope">
            <el-button link type="primary" @click="handleClassUpdate(scope.row)">
              <!--<span style="font-size: 12px">编辑班级信息</span>-->
              <span style="font-size: 12px">编辑小组信息</span>
            </el-button>
            <el-button link type="success" @click="handleClassStuManage(scope.row.classId)">
              <!--<span style="font-size: 12px">管理班级学生</span>-->
              <span style="font-size: 12px">管理小组成员</span>
            </el-button>
            <el-button link type="danger" @click="handleClassDel(scope.row)">
              <!--<span style="font-size: 12px">删除班级</span>-->
              <span style="font-size: 12px">删除学习小组</span>
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 班级列表-END -->

      <!-- 非移动端_班级分页-START -->
      <el-pagination
          v-if="!isMobile"
          v-show="total > 0"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10,20]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
      <!-- 非移动端_班级分页-END -->
      <!-- 移动端_班级分页-START -->
      <el-pagination
          v-if="isMobile"
          v-show="total > 0"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10]"
          :total="total"
          :pager-count="3"
          layout="total, sizes, prev, next"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
      <!-- 移动端_班级分页-END -->

      <!-- 添加或修改班级信息对话框 -->
      <AddAndEditClassDialog ref="addAndEditClassDialog" @call-get-class-list-dialog="getClassListDialog"/>
    </el-row>
    <!-- 班级列表-END -->

  </div>
  <!--移动端_班级列表-END-->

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

import AddAndEditClassDialog from './AddAndEditClassDialog.vue';
import {ElMessage, ElMessageBox} from "element-plus";
import useTeacherSpaceMenuStore from "@/store/modules/teacherSpaceMenu.js";
import router from "@/router/index.js";
import {getClassInfoList, removeClass} from "../../../../api/teacher/classManage/classInfoController.js";
import useClassInfoStore from "@/store/modules/classInfo.js";

const teacherSpaceMenuStore = useTeacherSpaceMenuStore();
const isShowClassList = ref(true); //  是否显示班级
const multiple = ref(true);     // 是否显示多项删除
const classList = ref([]);      // 班级列表
const total = ref();           // 分页总数
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  total: 0,
  classId: '',
  className: '',
  classCode: '',
  classAvatar: '',
  studentNum: '',
  classTeacherName: '',
});
const classTeacherName = ref("");  // 班级教师
const AVATAR_URL = ref("");       // 班级头像URL
const addAndEditClassDialog = ref();  // 定义子组件addAndEditClassDialog
const classStudentManage = ref();     // 定义子组件classStudentManage
const classForm = ref({});        // 班级form
const classInfoStore = useClassInfoStore();

/** 获取班级列表 */
function getClassList() {
  getClassInfoList(queryParams.value).then(res=>{
    if (res.code === 200) {
      classList.value = res.rows;
      total.value = res.total;
      classInfoStore.resetClassInfo()
    }
  })
  // AVATAR_URL.value = "http://pic.imeitou.com/uploads/allimg/220601/5-220601100026.jpg";
}

/** 新增班级按钮操作 */
function handleAdd() {
  classForm.value = {
    // "classAvatar": AVATAR_URL.value,
    "classAvatar": "",
    "className": "",
    "classTeacherName": classTeacherName.value,
    "createTime": ""
  };
  // addAndEditClassDialog.value.reset("新建班级", "新建班级", true, classForm.value);
  addAndEditClassDialog.value.reset("新建学习小组", "新建学习小组", true, classForm.value);
}

/** 编辑班级信息 */
function handleClassUpdate(rawValue) {
  classInfoStore.setClassInfo(rawValue);
  // addAndEditClassDialog.value.reset("编辑班级信息", "保存", true, rawValue);
  addAndEditClassDialog.value.reset("编辑小组信息", "保存", true, rawValue);
}

/** 管理班级学生 */
function handleClassStuManage(classId) {
  router.push(
      {
        path: '/teacher/mySpace/classGroupManage/classStudentManage/' + classId
      }
  );
}

/** 删除班级 */
function handleClassDel(rowValue) {
  ElMessageBox.confirm(
      "确定删除 <span style='color:red'>" + rowValue.className + "</span> 吗？",
      '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: true // 允许使用 HTML 标签
      }).then(() => {
    // 执行删除操作
    removeClass(rowValue.classId).then(res=>{
      if(res.code===200) {
        getClassList();
        ElMessage.success(res.msg)
      } else {
        ElMessage.error(res.msg);
      }
    })
  }).catch(() => {
  });
}

/** 显示页面 */
function handleSizeChange(val) {
  // console.log('显示页面=>',val)
  queryParams.value.pageSize = val
  getClassList(queryParams.value);
}

/** 页面数跳转 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  getClassList(queryParams.value);
}

/** 复制功能 */
function copyToClipboard(value) {
  // 使用 Clipboard API
  navigator.clipboard.writeText(value)
      .then(() => {
        // 提示用户复制成功
        // ElMessage.success('班级Code已复制~');
        ElMessage.success('小组Code已复制~');
      })
      .catch(err => {
        ElMessage.error('复制失败，请重试！');
        console.error('复制失败:', err);
      });
};

/** 初始化dialog列表 */
function getClassListDialog() {
  getClassList();
  addAndEditClassDialog.value.reset("", "", false, "");
}
onMounted(() => {
  getClassList();
})
</script>

<style lang="scss" scoped>
// 班级列表-START
.class_group_manage {
  padding: 10px;
  width: 100%;
  height: 100%;

  .table_container {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 150px);
    @media (max-width: 992px) {

    }

    @media (max-width: 768px) {
      margin-top: 10px;
    }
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

// 班级列表-END

// 班级学生-START
.class_stu_manage {
  width: 100%;
  height: 100%;
}

// 班级学生-END
</style>

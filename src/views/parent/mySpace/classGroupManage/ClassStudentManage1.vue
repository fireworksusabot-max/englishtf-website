<!--班级学生管理-->
<template>
  <div class="class_student_manage">
    <!-- 搜索框-START -->
    <el-row>
      <el-col :span="18">
        <el-form :inline="true" :model="queryParams" label-width="68px">
          <el-form-item class="el_table_fontsize_16" label="学生姓名" prop="studentName">
            <el-input
                v-model="queryParams.studentName"
                clearable
                placeholder="请输入学生姓名"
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
            <el-button type="primary" style="width: 80px" @click="onSearch(queryParams)">搜索</el-button>
          </el-form-item>
        </el-form>
      </el-col>
      <el-col :span="6">
        <el-tag :size="'large'" style="float: right; cursor: pointer" type="primary" @click="onClassGroupManage">
          <img src="@/assets/icons/svg/class-group-manage.png" style="height: 20px"/>
          <span style="font-size: 14px">爱好管理</span>
        </el-tag>
      </el-col>
    </el-row>
    <!-- 搜索框-END -->

    <!--新增学生-START-->
    <el-row>
      <el-col :span="4">
        <el-button type="primary">新增学生</el-button>
      </el-col>
    </el-row>
    <!--新增学生-END-->


    <!-- 表格-START -->
    <el-row class="table_container el_row_margin_top_10">
      <el-table :data="studentList" border class="el_table_fontsize_16" @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <el-table-column align="center" fixed="left" label="账号状态" prop="studentAccountStatus" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.studentAccountStatus === '正常'" type="primary">正常</el-tag>
            <el-tag v-if="scope.row.studentAccountStatus === '封禁'" type="danger">封禁</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="left" label="学生姓名" prop="studentName" width="122"/>
        <el-table-column align="center" label="学生学号" prop="studentNumber" width="180"/>
        <el-table-column align="center" label="账号" prop="userName" width="200"/>
        <el-table-column align="center" label="班级名称" prop="className" width="180"/>
        <el-table-column align="center" label="性别" prop="studentSex" width="100"/>
        <el-table-column align="center" fixed="right" label="操作" width="300">
          <template #default="scope">
            <el-button link type="primary" @click="handleStuUpdate(scope.row)">编辑学生信息</el-button>
            <el-button v-if="scope.row.studentAccountStatus === '封禁'" link
                       type="success"
                       @click="handleUpdateAccountStatus(scope.row, '解封')">
              解封账号
            </el-button>
            <el-button v-if="scope.row.studentAccountStatus === '正常'" link
                       type="danger"
                       @click="handleUpdateAccountStatus(scope.row, '封禁')">
              封禁账号
            </el-button>
            <el-button link type="danger" @click="handleStuDel(scope.row)">踢出班级</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- 表格-END -->

    <!-- 班级学生信息分页-START -->
    <el-pagination
        v-show="total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-sizes="[10,20,50]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 班级学生信息分页-END -->

    <!--修改班级小组信息对话框-START-->
    <EditClassGroupDialog ref="editClassGroupDialog"/>
    <!--修改班级小组信息对话框-END-->

    <!--修改学生信息对话框-START-->
    <EditStuDialog ref="editStuDialog"/>
    <!--修改学生信息对话框-END-->

  </div>
</template>

<script setup>
import EditClassGroupDialog from './EditClassGroupDialog.vue';
import EditStuDialog from './EditStuDialog.vue';
import {ElMessage, ElMessageBox} from "element-plus";
import { useRoute } from 'vue-router';

const isShowClassList = ref(false)
const editClassGroupDialog = ref();  // 定义子组件EditClassGroupDialog
const editStuDialog = ref();  // 定义子组件EditStuDialog
const studentList = ref([]);  // 班级学生
// 搜索
const queryParams = ref({
  "pageNum": 1,
  "pageSize": 10,
  "studentAccountStatus": "",
  "studentName": "",
  "classId": ''
});
const classGroupList = ref([]);   // 班级小组列表
const classStuGroupList = ref([]);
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
const total = ref(1);  // 总数
const route = useRoute();
// 获取路由参数 classId
const classId = route.params.classId;


/** 查询 */
function onSearch(value) {

}

/** 获取班级学生列表 */
function getStuList(value) {
  studentList.value = [
    {
      "studentClassId": 1,
      "userName": "adakng",
      "studentName": "张一",
      "className": "八 年 1 班",
      "studentNumber": "20215120101",
      "studentSex": "男",
      "studentAccountStatus": "正常",
    },
    {
      "studentClassId": 2,
      "userName": "adakng",
      "studentName": "王二",
      "className": "八 年 1 班",
      "studentNumber": "20215120101",
      "studentSex": "女",
      "studentAccountStatus": "封禁",
    },
  ];
}

/** 编辑学生信息 */
function handleStuUpdate(rowValue) {
  editStuDialog.value.onDialogValue("编辑学生信息", "保存", true, rowValue)
}

/** 改变学生账号状态 */
function handleUpdateAccountStatus(rowValue, studentAccountStatusValue) {
  ElMessageBox.confirm(
      "确定<span style='color: red'> " + studentAccountStatusValue + " </span> <span style='font-weight: bold'> '" + rowValue.userName + "'</span> 账号吗？",
      '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: true // 允许使用 HTML 标签
      }).then(() => {
    // 执行删除操作
  }).catch(() => {
  });
}

/** 学生踢出班级 */
function handleStuDel(rowValue) {
  ElMessageBox.confirm(
      "确定将 <span style='color:red'>" + rowValue.studentName + " </span> 踢出班级吗？",
      '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: true // 允许使用 HTML 标签
      }).then(() => {
    // 执行删除操作
  }).catch(() => {
  });
}

/** 查询所有的班级小组列表 */
function getClassGroupList(value) {
  classGroupList.value = [
    {"groupId": "1", "groupName": "科学"},
    {"groupId": "2", "groupName": "历史"},
    {"groupId": "3", "groupName": "文学"},
  ];
}

/** 查询班级学生小组信息 */
function getClassStuGroupList(classId) {
  classStuGroupList.value = [
    {
      "studentGroupId": "1", "className": "八年1班", "studentName": "张一 ", "studentNumber": "2021514",
      "groupNameList": ["科学", "历史", "文学"], "studentAccountStatus": "正常"
    },
    {
      "studentGroupId": "2", "className": "八年1班", "studentName": "王二", "studentNumber": "2021514",
      "groupNameList": ["历史", "文学"], "studentAccountStatus": "封禁"
    },
    {
      "studentGroupId": "3", "className": "八年1班", "studentName": "张一 ", "studentNumber": "2021514",
      "groupNameList": ["科学", "历史", "文学"], "studentAccountStatus": "正常"
    },
    {
      "studentGroupId": "3", "className": "八年1班", "studentName": "张一 ", "studentNumber": "2021514",
      "groupNameList": ["科学", "历史", "文学"], "studentAccountStatus": "正常"
    },
    {
      "studentGroupId": "1", "className": "八年1班", "studentName": "张一 ", "studentNumber": "2021514",
      "groupNameList": ["科学", "历史", "文学"], "studentAccountStatus": "正常"
    },
    {
      "studentGroupId": "2", "className": "八年1班", "studentName": "王二", "studentNumber": "2021514",
      "groupNameList": ["历史", "文学"], "studentAccountStatus": "封禁"
    },
    {
      "studentGroupId": "3", "className": "八年1班", "studentName": "张一 ", "studentNumber": "2021514",
      "groupNameList": ["科学", "历史", "文学"], "studentAccountStatus": "正常"
    },
    {
      "studentGroupId": "3", "className": "八年1班", "studentName": "张一 ", "studentNumber": "2021514",
      "groupNameList": ["科学", "历史", "文学"], "studentAccountStatus": "正常"
    },
    {
      "studentGroupId": "2", "className": "八年1班", "studentName": "王二", "studentNumber": "2021514",
      "groupNameList": ["历史", "文学"], "studentAccountStatus": "封禁"
    },
    {
      "studentGroupId": "2", "className": "八年1班", "studentName": "王二", "studentNumber": "2021514",
      "groupNameList": ["历史", "文学"], "studentAccountStatus": "封禁"
    },
  ];
}

/** 爱好小组管理 */
function onClassGroupManage() {
  ElMessage.warning('【爱好管理】 model 正在开发中~')
  // getClassStuGroupList(1)
  // editClassGroupDialog.value.onDialogValue("爱好管理", "保存", true, classGroupList.value, classStuGroupList.value);
}

onMounted(() => {
  queryParams.value.classId = classId;
  getStuList(queryParams);
  getClassGroupList(queryParams);
});
</script>

<style lang="scss" scoped>
.class_student_manage {
  //padding: 10px;
  width: 100%;
  height: 100%;

  .table_container {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 195px);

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

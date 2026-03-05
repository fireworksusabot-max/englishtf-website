<!--班级学生管理-->
<template>
  <div class="class_student_manage">
    <!-- 搜索框-START -->
    <el-row>
      <el-col :span="18">
        <el-form :inline="true" :model="queryParams" label-width="68px">
          <!--<el-form-item class="el_table_fontsize_16" label="学生姓名" prop="studentName">-->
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
            <el-button v-if="!isMobile" disabled type="primary" style="width: 80px" @click="onSearch(queryParams)">
              <span >搜索</span>
            </el-button>
            <el-button  v-if="isMobile" disabled type="primary" style="width: 60px" @click="onSearch(queryParams)">
              <span style="font-size: 12px">搜索</span>
            </el-button>
          </el-form-item>
        </el-form>
      </el-col>
      <!--<el-col :span="6">-->
      <!--  <el-tag :size="'large'" style="float: right; cursor: pointer" type="primary" @click="onClassGroupManage">-->
      <!--    <img src="@/assets/icons/svg/class-group-manage.png" style="height: 20px"/>-->
      <!--    <span style="font-size: 14px">爱好管理</span>-->
      <!--  </el-tag>-->
      <!--</el-col>-->
    </el-row>
    <!-- 搜索框-END -->

    <!--新增学生-START-->
    <el-row>
      <el-col :span="4">
        <el-button type="primary" @click="onCreateLowerGradeStuDialog">
          <!--<span v-if="!isMobile">新增学生账号(总数仅限1000个)</span>-->
          <span v-if="!isMobile">新增小组成员账号(总数仅限1000个)</span>
          <!--<span v-if="isMobile" style="font-size: 12px">新增学生账号(总数仅限1000个)</span>-->
          <span v-if="isMobile" style="font-size: 12px">新增小组成员账号(总数仅限1000个)</span>
        </el-button>
      </el-col>
    </el-row>
    <!--新增学生-END-->


    <!-- 非移动端_表格-START -->
    <el-row v-if="isDesktop || isTablet" class="table_container el_row_margin_top_10">
      <el-table :data="studentList" border class="el_table_fontsize_16" @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <el-table-column align="center" fixed="left" label="账号状态" prop="studentAccountStatus" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.studentAccountStatus === '0'" type="primary">正常</el-tag>
            <el-tag v-if="scope.row.studentAccountStatus === '1'" type="danger">封禁</el-tag>
          </template>
        </el-table-column>
        <!--<el-table-column v-if="isDesktop" align="center" fixed="left" label="学生姓名" prop="studentName" />-->
        <el-table-column v-if="isDesktop" align="center" fixed="left" label="小组成员姓名" prop="studentName" />
        <!--<el-table-column v-if="isTablet" align="center" fixed="left" label="学生姓名" prop="studentName" width="180"/>-->
        <el-table-column v-if="isTablet" align="center" fixed="left" label="小组成员姓名" prop="studentName" width="180"/>
        <el-table-column align="center" label="小组成员学号" prop="studentNumber" width="180"/>
        <el-table-column align="center" label="小组成员账号" prop="userName" width="220">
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
        <el-table-column align="center" label="小组名称" prop="className" width="200"/>
        <el-table-column align="center" label="性别" prop="studentSex" width="100">
          <template #default="scope">
            <el-text v-if="scope.row.studentSex==='0'">男</el-text>
            <el-text v-else-if="scope.row.studentSex==='1'">女</el-text>
            <el-text v-else>未知</el-text>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="right" label="操作" width="146">
          <template #default="scope">
            <!--<el-button link type="primary" @click="handleStuUpdate(scope.row)">编辑学生信息</el-button>-->
            <el-button link type="primary" @click="handleStuUpdate(scope.row)">编辑小组成员信息</el-button>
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
            <!--<el-button link type="danger" @click="handleStuDel(scope.row)">踢出班级</el-button>-->
            <el-button link type="danger" @click="handleStuDel(scope.row)">踢出学习小组</el-button>
            <el-button link type="danger" @click="handleInitStuPsw(scope.row)">初始化密码</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- 非移动端_表格-END -->

    <!-- 移动端_表格-START -->
    <el-row v-if="isMobile" class="table_container el_row_margin_top_10">
      <el-table  v-if="studentList.length > 0" :data="studentList" border
                 :cell-style="{ padding: '0' }"
                 style="width:98vw;"
                 class="el_table_fontsize_16" @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="32"/>
        <el-table-column align="center" label="详情" prop="userName" >
          <template #default="scope">
            <el-card>
              <el-row>
                <el-col :span="18">
                  <el-row>
                    <span class="mobile_card_label">账号状态:</span>
                    <span class="mobile_card_value">
                  <el-tag v-if="scope.row.studentAccountStatus === '0'" type="primary">正常</el-tag>
                  <el-tag v-if="scope.row.studentAccountStatus === '1'" type="danger">封禁</el-tag>
                </span>
                  </el-row>
                  <el-row>
                    <span class="mobile_card_label">账号:</span>
                    <span class="mobile_card_value">{{scope.row.userName}}</span>
                  </el-row>
                  <el-row>
                    <!--<span class="mobile_card_label">班级名称:</span>-->
                    <span class="mobile_card_label">小组名称:</span>
                    <span class="mobile_card_value">{{scope.row.className}}</span>
                  </el-row>
                  <el-row>
                    <!--<span class="mobile_card_label">学生姓名:</span>-->
                    <span class="mobile_card_label">小组成员姓名:</span>
                    <span class="mobile_card_value">{{scope.row.studentName}}</span>
                  </el-row>
                  <el-row>
                    <!--<span class="mobile_card_label">学生学号:</span>-->
                    <span class="mobile_card_label">小组成员学号:</span>
                    <span class="mobile_card_value">{{scope.row.studentNumber}}</span>
                  </el-row>
                  <el-row>
                    <span class="mobile_card_label">性别:</span>
                    <span>
                  <el-text class="mobile_card_value" v-if="scope.row.studentSex==='0'">男</el-text>
                  <el-text class="mobile_card_value" v-else-if="scope.row.studentSex==='1'">女</el-text>
                  <el-text class="mobile_card_value" v-else>未知</el-text>
                </span>
                  </el-row>
                </el-col>
                <el-col :span="6"
                        style="
                        border-left: #e7e7e7 1px solid;
                        display: flex; flex-direction: column; justify-content: center;">
                  <el-row>
                    <el-button size="small" link type="primary" @click="handleStuUpdate(scope.row)">
                      <!--<span style="font-size: 10px">编辑学生信息</span>-->
                      <span style="font-size: 10px">编辑小组成员信息</span>
                    </el-button>
                  </el-row>
                  <el-row>
                    <el-button v-if="scope.row.studentAccountStatus === '封禁'" link
                               type="success"
                               @click="handleUpdateAccountStatus(scope.row, '解封')">
                      <span style="font-size: 10px">解封账号</span>
                    </el-button>
                    <el-button v-if="scope.row.studentAccountStatus === '正常'" link
                               type="danger"
                               @click="handleUpdateAccountStatus(scope.row, '封禁')">
                      <span style="font-size: 10px">封禁账号</span>
                    </el-button>
                  </el-row>
                  <el-row>
                    <el-button link type="danger" @click="handleStuDel(scope.row)">
                      <!--<span style="font-size: 10px">踢出班级</span>-->
                      <span style="font-size: 10px">踢出学习小组</span>
                    </el-button>
                  </el-row>
                  <el-row>
                    <el-button link type="danger" @click="handleInitStuPsw(scope.row)">
                      <span style="font-size: 10px">初始化密码</span>
                    </el-button>
                  </el-row>
                </el-col>
              </el-row>
            </el-card>
          </template>
        </el-table-column>
      </el-table >
      <el-empty v-else description="No Data"/>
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
        :pager-count="3"
        :total="queryParams.total"
        layout="total, sizes, prev, pager, next"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!-- 移动端_班级学生信息分页-END -->

    <!--修改班级小组信息对话框-START-->
    <EditClassGroupDialog ref="editClassGroupDialog"/>
    <!--修改班级小组信息对话框-END-->

    <!--修改学生信息对话框-START-->
    <EditStuDialog ref="editStuDialog" @handleGetStuList="initStuList"/>
    <!--修改学生信息对话框-END-->

    <!-- 初始化密码-START -->
    <InitPswDraw ref="initPswDraw" />
    <!-- 初始化密码-END -->

    <!-- 低年级学生账号-START -->
    <!--<el-dialog v-model="isOpenCreateStuDialog" title="批量创建学生账号" append-to-body-->
    <el-dialog v-model="isOpenCreateStuDialog" title="批量创建小组成员账号" append-to-body
               :width="isDesktop?'50vw':(isTablet? '80vw':'98vw')" @close="cancelCreateLowerGradeStuDialog">
      <!--PC端_START-->
      <el-form
          v-if="!isMobile"
          label-width="auto"
          :model="lowerGradeForm"
          style="max-width: 700px"
      >
        <el-form-item label="批量所创建的账号密码为:">
          <!--<el-row><span style="color: #C03639;font-size: 16px">该班班级code+账号后4位数</span></el-row>-->
          <el-row><span style="color: #C03639;font-size: 16px">该小组code+账号后4位数</span></el-row>
          <!--<el-row style="font-size: 16px"><span>(eg:班级code为:abcd,账号为:654321; 密码为:</span><span style="font-weight: bold">abcd4321</span>)</el-row>-->
          <el-row style="font-size: 16px"><span>(eg:小组code为:abcd,账号为:654321; 密码为:</span><span style="font-weight: bold">abcd4321</span>)</el-row>
        </el-form-item>
        <el-form-item label="创建账号个数(账号总数不超过1000):">
          <el-input v-model="lowerGradeForm.createAccountNum" clearable/>
        </el-form-item>
      </el-form>
      <!--PC端_END-->

      <!--移动端_START-->
      <el-form
          v-if="isMobile"
          label-width="auto"
          :model="lowerGradeForm"
          style="max-width: 700px"
      >
        <!--<el-row><span style="color: #C03639;font-size: 12px">该班班级code+账号后4位数</span></el-row>-->
        <el-row><span style="color: #C03639;font-size: 12px">该小组code+账号后4位数</span></el-row>
        <!--<el-row style="font-size: 12px"><span>(eg:班级code为:abcd,账号为:654321; 密码为:</span><span style="font-weight: bold">abcd4321</span>)</el-row>-->
        <el-row style="font-size: 12px"><span>(eg:小组code为:abcd,账号为:654321; 密码为:</span><span style="font-weight: bold">abcd4321</span>)</el-row>
        <el-divider style="margin: 8px 0 8px 0" />
        <el-form-item
            label="创建账号个数(账号总数不超过1000):">
          <el-input v-model="lowerGradeForm.createAccountNum" clearable/>
        </el-form-item>
      </el-form>
      <!--移动端_END-->
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleCreateLowerGradeStu(lowerGradeForm)">创建账号</el-button>
          <el-button @click="cancelCreateLowerGradeStuDialog">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 低年级学生账号-END -->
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

import EditClassGroupDialog from './EditClassGroupDialog.vue';
import EditStuDialog from './EditStuDialog.vue';
import InitPswDraw from './InitPswDraw.vue';
import {ElMessage, ElMessageBox} from "element-plus";
import { useRoute } from 'vue-router';
import {deleteClassStudent, getClassInfoList} from "@/api/teacher/classManage/classStudentInfoController.js";
import {createLowerGradeStudentInfo, removeClass} from "@/api/teacher/classManage/classInfoController.js";
import { ElLoading } from 'element-plus'
const fullscreenLoading = ref(false); // 加载
const initPswDraw = ref();
const isShowClassList = ref(false)
const editClassGroupDialog = ref();  // 定义子组件EditClassGroupDialog
const editStuDialog = ref();  // 定义子组件EditStuDialog
const studentList = ref([]);  // 班级学生
const isOpenCreateStuDialog = ref(false);
// 搜索
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  total: 0,
  classId: '',
  studentAccountStatus: '',
  studentName: '',
});
const classGroupList = ref([]);   // 班级小组列表
const classStuGroupList = ref([]);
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
const route = useRoute();
// 获取路由参数 classId
const classId = route.params.classId;


/** 打开加载 */
function openFullScreen() {
  return ElLoading.service({
    lock: true,
    text: 'Loading',
    background: 'rgba(0, 0, 0, 0.7)',
  });
}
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
  getClassInfoList(value).then(res=>{
    if (res.code === 200) {
      // console.log('获取班级学生列表')
      // console.log(res.data.list)
      studentList.value = res.data.list
      queryParams.value.total = res.data.total
      queryParams.value.pageNum = res.data.pageNum
      queryParams.value.pageSize = res.data.pageSize
    }
  })
}

/** 新建学生 */
function onCreateLowerGradeStuDialog() {
  isOpenCreateStuDialog.value = true;
}
function cancelCreateLowerGradeStuDialog() {
  lowerGradeForm.value.createAccountNum = 0;
  isOpenCreateStuDialog.value = false;
}
/** 创建低年级学生 */
function handleCreateLowerGradeStu(form) {
  const loading = openFullScreen();
  if (form.createAccountNum<1 || form.createAccountNum>1000) ElMessage.warning("请正确填写表单信息")
  createLowerGradeStudentInfo(form).then(res=>{
    if (res.code === 200) {
      getStuList(queryParams.value);
      ElMessage.success(res.msg)
      isOpenCreateStuDialog.value = false;
    } else {
      ElMessage.error(res.msg)
    }
    loading.close()
  }).catch(error => {
    loading.close(); // 确保在请求失败时也关闭loading
    console.error("创建低年级学生请求失败"+error.message)
    ElMessage.error("请求失败,请联系系统管理员~");
  });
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
      // "确定将 <span style='color:red'>" + rowValue.userName + " </span> 踢出班级吗？",
      "确定将 <span style='color:red'>" + rowValue.userName + " </span> 踢出学习小组吗？",
      '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: true // 允许使用 HTML 标签
      }).then(() => {
    let query = {
      classId:rowValue.classId,
      studentId:rowValue.studentId
    };
    deleteClassStudent(query).then(res=>{
      if (res.code === 200) {
        getStuList(queryParams.value);
        ElMessage.success(res.msg)
      } else {
        ElMessage.error(res.msg)
      }
    })
  }).catch(() => {
  });
}
/** 初始化密码 */
function handleInitStuPsw(rawValue) {
  initPswDraw.value.reset(true, rawValue)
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

// /** 显示页面 */
// function handleSizeChange(val) {
//   queryParams.value.pageSize = val
//   getStuList(queryParams.value);
// }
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
  lowerGradeForm.value.classId = classId;
  getStuList(queryParams.value);
  getClassGroupList(queryParams);
});
</script>

<style lang="scss" scoped>
:deep(.el-card__body) {
  @media (max-width: 768px) {
    padding: 2px 0 0 2px!important;
  }
}

.mobile_card_label{
  font-weight: bold;
  font-size: 12px;
}

.mobile_card_value{
  margin-left: 2px;
  font-size: 12px;
}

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

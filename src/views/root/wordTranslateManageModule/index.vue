<!--管理员端——gptWord提示词管理模块-->
<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <!--v-hasPermi="['system:config:add']"-->
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAdd"
            disabled
        >新增</el-button>
      </el-col>
    </el-row>

    <el-table :data="gptRoleList" border  style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" align='center' width="55" />
      <el-table-column prop="gptWordId"  label="编号" align="center" width="80" fixed="left"/>
      <el-table-column prop="gptWordState" align='center' label="状态"  width="90" fixed="left">
        <template  #default="scope">
          <el-tag v-if="scope.row.gptWordState=='1'" shape="round" theme="success">
            <CheckCircleFilledIcon />
            正在使用中
          </el-tag>
          <el-tag v-if="scope.row.gptWordState=='0'" shape="round" theme="danger">
            <CloseCircleFilledIcon />
            停用
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="gptWordType" align='center' label="翻译类型"  />
      <el-table-column prop="gptWordText" align='center' label="描述" show-overflow-tooltip>
        <template #default="scope">
          <div v-if="scope.row.gptWordText">{{scope.row.gptWordText}}</div>
          <el-tag v-else type="success">
            无
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column  prop="createTime" align='center' label="创建时间" width="180" />
      <el-table-column  prop="updateTime" align='center' label="修改时间" width="180" />
      <el-table-column fixed="right" align='center' label="操作" width="200">
        <template #default="scope">
          <el-button link type="primary" @click="handleEdit(scope.row)">编辑</el-button>
          <!--<el-button link type="danger" size="small" @click="handleRowDel(scope.row.recruitmentId)">删除</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <!--dialog 弹窗-->
    <el-dialog v-model="dialogFormVisible" :title="dialogType === 'add' ? '新增' : '编辑'" min-width="450px" @close="handleCloseDialog">
      <el-form :model="dialogTableForm" label-width="auto">
        <el-form-item label="翻译类型">
          <el-input v-model="dialogTableForm.gptWordType" autocomplete="off" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="dialogTableForm.gptWordText" autocomplete="off" type="textarea" rows="20"/>
        </el-form-item>
        <el-form-item label="状态" v-if="dialogTableForm.gptWordState">
          <el-tag v-if="dialogTableForm.gptWordState=='1'" shape="round" theme="success">
            <CheckCircleFilledIcon />
            正在使用中
          </el-tag>
          <t-tag v-if="dialogTableForm.gptWordState=='0'" shape="round" theme="danger">
            <CloseCircleFilledIcon />
            停用
          </t-tag>
        </el-form-item>
      </el-form>
      <template #footer>
          <span class="dialog-footer">
            <el-button type="primary" @click="dialogConfirm">确认</el-button>
          </span>
      </template>
    </el-dialog>

    <!--<pagination-->
    <!--    v-show="total > 0"-->
    <!--    :total="total"-->
    <!--    v-model:page="queryParams.pageNum"-->
    <!--    v-model:limit="queryParams.pageSize"-->
    <!--    @pagination="getList"-->
    <!--/>-->
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import {editGPTRole, getGPTRoleList} from "@/api/gptRole/gptRole.js";
import {
  addWordTranslateInfo,
  getWordTranslateList,
  updateWordTranslateInfo
} from "../../../api/wordTranslate/wordTranslate.js";

// GPT角色信息表
const gptRoleList = ref([]);
/** 查询请求 */
const queryParams = ref({
  gptWordId: undefined,
  gptWordType: undefined,
  gptWordState: undefined,
  gptWordText: undefined,
});
const total = ref(0);
const form = ref({});
// 多选
const multipleSelection = ref([]);
// 弹窗数据
const dialogTableForm = ref({})
// 弹窗是否打开
const dialogFormVisible = ref(false);
/** 弹窗类型 */
const dialogType =ref('')

/** 获取gptRole列表信息 */
function initGptWordRole(req) {
  getWordTranslateList(req).then(res=>{
    if (res.code === 200 ) {
      console.log(res)
      console.log(res.rows)
      console.log(res.total)
      gptRoleList.value = res.rows;
      // total.value = res.total;
    }
  })
}
/** 编辑gpt信息 */
function handleEditGptWord(gptWordVlue) {
  // let gptRole = {
  //   gptWordId: 1,
  //   gptWordText: gptWordVlue
  // }
  editGPTRole(gptWordVlue).then(res=>{
    if (res.code === 200 ) {
      ElMessage.success("修改成功");
      initGptWordRole(queryParams.value);
    }
  })
}
/** 新增按钮 */
function handleAdd() {
  dialogTableForm.value = {}
  dialogType.value = "add"
  dialogFormVisible.value = true
}
/**  编辑按钮 */
const handleEdit = (val) => {
  dialogTableForm.value = val
  dialogType.value = "edit"
  dialogFormVisible.value = true
}
/** 取消 */
function handleCloseDialog() {
  initGptWordRole(queryParams.value);
  // dialogTableForm.value = {}
  // dialogFormVisible.value = false
}
/** 确认按钮 */
const dialogConfirm = () => {
  if (dialogType.value === "edit") {
    updateWordTranslateInfo(dialogTableForm.value).then(res=>{
      if (res.code === 200) {
        initGptWordRole(queryParams.value);
        ElMessage.success('修改成功~')
      }
    })
  }
  if (dialogType.value === "add") {
    addWordTranslateInfo(dialogTableForm.value).then(res=>{
      if (res.code === 200) {
        initGptWordRole(queryParams.value);
        ElMessage.success('添加成功~')
      }
    })
  }

  dialogFormVisible.value = false
}
/** 删除一条按钮 */
const handleRowDel = (id) => {
  // initSysUserInfoList(params.value);
}

/** 删除多条 */
const handleListDel = () => {
  // multipleSelection.value.forEach(id => {
  //   handleRowDel(id)
  // })
  // multipleSelection.value = [];
}
onMounted(()=>{
  initGptWordRole(queryParams.value);
})

</script>
<style lang="scss" scoped>
.app-container {
  width: 100%;
  height: 100%;
}
</style>

<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true"  label-width="68px">
      <el-form-item label="类型名" prop="configName">
        <el-input
            v-model="queryParams.articleTypeName"
            placeholder="请输入类型名称"
            clearable
            style="width: 240px"
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="类型状态" prop="configType">
        <el-select v-model="queryParams.isDelete" placeholder="类型状态" clearable>
          <el-option
              v-for="dict in sys_yes_no"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间" style="width: 308px;">
        <el-date-picker
            v-model="dateRange"
            value-format="YYYY-MM-DD"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery" disabled>搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery" disabled>重置</el-button>
      </el-form-item>
    </el-form>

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
      <!--<el-col :span="1.5">-->
      <!--  &lt;!&ndash;v-hasPermi="['system:config:edit']"&ndash;&gt;-->
      <!--  <el-button-->
      <!--      type="success"-->
      <!--      plain-->
      <!--      icon="Edit"-->
      <!--      :disabled="single"-->
      <!--      @click="handleUpdate"-->

      <!--  >修改</el-button>-->
      <!--</el-col>-->
      <!--<el-col :span="1.5">-->
      <!--  <el-button type="primary" class="el_input_primary_button" @click="handleAdd">新增</el-button>-->
      <!--  <el-button type="danger" @click="handleListDel" v-if="multipleSelection.length > 0">批量删除</el-button>-->
      <!--</el-col>-->
    </el-row>

    <el-table :data="articleTypeList" border  style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="articleTypeId" label="编号" align="center" width="80" fixed="left"/>
      <el-table-column prop="isDelete" label="状态" align="center" width="90" fixed="left">
        <template  #default="scope">
          <el-tag v-if="scope.row.isDelete=='0'" shape="round" type="primary">
            <!--<CheckCircleFilledIcon />-->
            正常
          </el-tag>
          <el-tag v-if="scope.row.isDelete=='1'" shape="round" type="danger">
            <!--<CloseCircleFilledIcon />-->
            停用
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="articleTypeName" align="center" label="类型名" width="220" fixed="left"/>
      <el-table-column prop="remark" label="备注" align="center" width="550" />
      <el-table-column  prop="createTime" label="创建时间" align="center" width="180" />
      <el-table-column  prop="updateTime" label="更新时间" align="center" width="180" />
      <el-table-column fixed="right" label="操作" align="center" width="100">
        <template #default="scope">
          <el-button link type="primary" @click="handleEdit(scope.row)">编辑</el-button>
          <!--<el-button link type="danger" size="small" @click="handleRowDel(scope.row.recruitmentId)">删除</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <!--dialog 弹窗-->
    <el-dialog v-model="dialogFormVisible" :title="dialogType === 'add' ? '新增' : '编辑'" min-width="450px" @close="handleCloseDialog">
      <el-form :model="dialogTableForm" label-width="auto">
        <el-form-item label="类型名">
          <el-input v-model="dialogTableForm.articleTypeName" autocomplete="off" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="dialogTableForm.remark" autocomplete="off" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="dialogTableForm.isDelete" placeholder="状态">
            <el-option
                v-for="dict in sys_yes_no"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="dialogType !== 'add'" label="状态">
          <el-tag v-if="dialogTableForm.isDelete=='0'" shape="round" type="primary">
            <el-tag type="primary">正常</el-tag>
          </el-tag>
          <t-tag v-if="dialogTableForm.isDelete=='1'" shape="round" type="danger">
            <el-tag type="danger">停用</el-tag>
          </t-tag>
        </el-form-item>
      </el-form>
      <template #footer>
          <span class="dialog-footer">
            <el-button type="primary" @click="dialogConfirm">确认</el-button>
          </span>
      </template>
    </el-dialog>

    <el-pagination
        v-show="total > 0"
        :total="total"
        :page-sizes="[10,20,50]"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup>
import { listArticleType } from '@/api/article/articleType.js';
import { ElMessage } from 'element-plus'
import {addArticleType, updateArticleType} from "../../../api/article/articleType.js";

// 文章列表
const articleTypeList = ref([]);
/** 查询请求 */
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    articleTypeName: undefined,
    articleTypeId: undefined,
    isDelete: undefined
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
/** 类型状态下拉框 */
const sys_yes_no = ref([
  {
    value: 0,
    label: '正常',
  },
  {
    value: 1,
    label: '停用',
  }
])
/** 获取文章类型列表 */
function initArticleType(query) {
  listArticleType(query).then(res=>{
    if (res.code === 200 ) {
      console.log(res)
      console.log(res.rows)
      console.log(res.total)
      articleTypeList.value = res.rows;
      total.value = res.total;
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
  initArticleType(queryParams.value);
  dialogFormVisible.value = false
}
/** 确认按钮 */
const dialogConfirm = () => {
  if (dialogType.value == "edit"){
    updateArticleType(dialogTableForm.value).then(res=>{
      if (res.code === 200) {
        ElMessage.success("修改成功");
        dialogFormVisible.value = false
        initArticleType(queryParams.value);
      }
    })
  } else if (dialogType.value == "add"){
    addArticleType(dialogTableForm.value).then(res => {
      if (res.code === 200) {
        ElMessage.success("新增成功");
        initArticleType(queryParams.value);
        dialogFormVisible.value = false
      }
    })
  }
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
/** 显示页面 */
function handleSizeChange(val) {
  queryParams.value.pageSize = val
  initArticleType(queryParams.value);
}
/** 页面数跳转 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  initArticleType(queryParams.value);
}


onMounted(()=>{
  initArticleType(queryParams.value);
})

</script>

<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="文章类型" prop="bugArticleTypeName">
        <el-input
            v-model="queryParams.bugArticleTypeName"
            placeholder="请输入文章类型名称"
            clearable
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否删除" prop="isDelete">
        <el-input
            v-model="queryParams.isDelete"
            placeholder="请输入是否删除"
            clearable
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="URL" prop="articleTypeUrl">
        <el-input
            v-model="queryParams.articleTypeUrl"
            placeholder="请输入具体URL"
            clearable
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAdd"
            v-hasPermi="['system:type:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="success"
            plain
            icon="Edit"
            :disabled="single"
            @click="handleUpdate"
            v-hasPermi="['system:type:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="danger"
            plain
            icon="Delete"
            :disabled="multiple"
            @click="handleDelete"
            v-hasPermi="['system:type:remove']"
        >删除</el-button>
      </el-col>
    </el-row>

    <el-table :data="typeList" border  style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" align="center" width="55" />
      <el-table-column prop="bugArticleTypeId" label="编号" align="center" width="80" fixed="left"/>
      <el-table-column prop="bugArticleTypeName" label="文章类型名称" align="center" width="160" fixed="left"/>
      <el-table-column prop="articleType" label="所属哪个网站哪种类型" align="center" width="180" />
      <el-table-column prop="articleTypeUrl" label="具体URL" align="center" width="520" />
      <el-table-column prop="remark" label="备注" align="center" width="420" />
      <el-table-column fixed="right" label="操作" align="center" >
        <template #default="scope">
          <el-button link type="primary" @click="handleUpdate(scope.row)">编辑</el-button>
          <!--<el-button link type="danger" size="small" @click="handleRowDel(scope.row.recruitmentId)">删除</el-button>-->
        </template>
      </el-table-column>
    </el-table>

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

    <!-- 添加或修改爬虫文章类型对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="typeRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="文章类型名称" prop="bugArticleTypeName" label-width="120">
          <el-input v-model="form.bugArticleTypeName" placeholder="请输入文章类型名称" />
        </el-form-item>
        <el-form-item label="具体URL" prop="articleTypeUrl" label-width="120">
          <el-input v-model="form.articleTypeUrl" placeholder="请输入具体URL" />
        </el-form-item>
        <el-form-item label="所属网站类型" prop="articleTypeUrl" label-width="120">
          <el-input v-model="form.articleType" placeholder="请输入所属哪个网站哪种类型" />
        </el-form-item>
        <!--<el-form-item label="是否删除" prop="isDelete" label-width="120">-->
        <!--  <el-input v-model="form.isDelete" placeholder="请输入是否删除" />-->
        <!--</el-form-item>-->
        <el-form-item label="备注" prop="remark" label-width="120">
          <el-input v-model="form.remark" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { listType, getType, delType, addType, updateType } from "@/api/bug/bugType.js";

const { proxy } = getCurrentInstance();

const typeList = ref([]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const title = ref("");
const form = ref({});
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  bugArticleTypeName: null,
  articleType: null,
  isDelete: null,
  articleTypeUrl: null
})


/** 查询爬虫文章类型列表 */
function getList(param) {
  loading.value = true;
  listType(param).then(response => {
    typeList.value = response.rows;
    total.value = response.total;
    loading.value = false;
  });
}

// 取消按钮
function cancel() {
  open.value = false;
  reset();
}

// 表单重置
function reset() {
  form.value = {
    bugArticleTypeId: null,
    bugArticleTypeName: null,
    articleType: null,
    createTime: null,
    updateTime: null,
    isDelete: null,
    remark: null,
    articleTypeUrl: null
  };
  proxy.resetForm("typeRef");
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList(queryParams.value);
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}

// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.bugArticleTypeId);
  single.value = selection.length != 1;
  multiple.value = !selection.length;
}

/** 新增按钮操作 */
function handleAdd() {
  reset();
  open.value = true;
  title.value = "添加爬虫文章类型";
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset();
  const _bugArticleTypeId = row.bugArticleTypeId || ids.value
  getType(_bugArticleTypeId).then(response => {
    form.value = response.data;
    open.value = true;
    title.value = "修改爬虫文章类型";
  });
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["typeRef"].validate(valid => {
    if (valid) {
      if (form.value.bugArticleTypeId != null) {
        updateType(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList(queryParams.value);
        });
      } else {
        addType(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功");
          open.value = false;
          getList(queryParams.value);
        });
      }
    }
  });
}

/** 删除按钮操作 */
function handleDelete(row) {
  const _bugArticleTypeIds = row.bugArticleTypeId || ids.value;
  proxy.$modal.confirm('是否确认删除爬虫文章类型编号为"' + _bugArticleTypeIds + '"的数据项？').then(function() {
    return delType(_bugArticleTypeIds);
  }).then(() => {
    getList(queryParams.value);
    proxy.$modal.msgSuccess("删除成功");
  }).catch(() => {});
}
/** 显示页面 */
function handleSizeChange(val) {
  queryParams.value.pageSize = val
  getList(queryParams.value);
}
/** 页面数跳转 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  getList(queryParams.value);
}
onMounted(()=>{
  getList(queryParams.value);
})
</script>

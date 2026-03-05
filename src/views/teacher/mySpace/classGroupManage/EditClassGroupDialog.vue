<!--修改班级小组信息对话框-->
<template>
  <div class="edit_cls_group_dialog">
    <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body width="85vw">
      <!--班级学生小组列表-START-->
      <el-row class="table_container">
        <el-table :data="claStuGroupForm" border class="el_table_fontsize_16" style="height: 58vh"
                  @selection-change="handleSelectionChange">
          <el-table-column align="center" type="selection" width="55"/>

          <!-- 账号状态列 -->
          <el-table-column align="center" fixed="left" label="账号状态" prop="studentAccountStatus" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.studentAccountStatus === '正常'" type="primary">正常</el-tag>
              <el-tag v-if="scope.row.studentAccountStatus === '封禁'" type="danger">封禁</el-tag>
            </template>
          </el-table-column>

          <!-- 班级名称列 -->
          <el-table-column align="center" disabled fixed="left" label="班级名称" prop="className" width="150"/>

          <!-- 学生姓名列 -->
          <el-table-column align="center" disabled fixed="left" label="学生姓名" prop="studentName" width="150"/>

          <!-- 学生学号列 -->
          <el-table-column align="center" disabled label="学生学号" prop="studentNumber" width="180"/>

          <!-- 动态生成班级分组列 -->
          <el-table-column
              v-for="(group, index) in classGroupNameList"
              :key="group.groupId"
              :label="group.groupName"
              align="center"
          >
            <template #header>
              <el-tag closable
                      @close="removeGroup(index)"
                      @dblclick="editTag(index)"
                      :contentEditable="editingTagIndex === index"
                      @blur="saveTag(index)"
                      @keydown.enter="saveTag(index)"
              >
                {{ group.groupName }}
              </el-tag>
            </template>
            <template #default="{ row }">
              <!-- 显示复选框 -->
              <el-checkbox :checked="row.groupNameList.includes(group.groupName)"></el-checkbox>
            </template>
          </el-table-column>

          <!-- 自定义 "+ 加组" 列头，触发方法 -->
          <el-table-column align="center" width="180">
            <template #header>
              <el-button size="mini" type="primary" @click="addClassGroup">+ 加组</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-row>
      <!--班级学生小组列表-END-->

      <!-- 班级分页-START -->
      <el-pagination
          v-show="total > 0"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10,20,50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          style="margin-top: 5px"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
      <!-- 班级分页-END -->

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">{{ dialogBtnTxt }}</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>

import {ElMessage} from "element-plus";

const classTeacherName = ref("");           // 班级教师
const isOpenDialog = ref(false);            // 是否打开Dialog表单
const dialogTitle = ref("");                // dialog表单title
const dialogBtnTxt = ref("");               // dialog表单按钮文本
const classGroupNameList = ref([]);        // 班级小组名称列表
const claStuGroupForm = ref([]);           // 班级学生小组form
const total = ref(1);
const queryParams = ref({
  "pageNum": 1,
  "pageSize": 10
});

// 表格列配置
const tableColumns = reactive([
  {label: '账号状态', prop: 'studentAccountStatus', width: 100, fixed: 'left'},
  {label: '班级名称', prop: 'className', width: 150, fixed: 'left'},
  {label: '学生姓名', prop: 'studentName', width: 150, fixed: 'left'},
  {label: '学生学号', prop: 'studentNumber', width: 180}
]);

// 当前正在编辑的标签索引
const editingTagIndex = ref(null);
// 记录哪些分组是新添加的
const newGroups = ref([]);

// 点击 "+ 加组" 时添加新分组
const addClassGroup = () => {
  const newGroup = {groupId: Date.now(), groupName: '科技'};

  // 向班级分组列表中添加新分组
  classGroupNameList.value.push(newGroup);

  // 记录新添加的分组
  newGroups.value.push(newGroup.groupId);
};

// 删除分组
const removeGroup = (index) => {
  // 从班级分组列表中移除该分组
  classGroupNameList.value.splice(index, 1);

  // 从记录新分组的列表中移除该分组
  newGroups.value = newGroups.value.filter(id => id !== classGroupNameList.value[index].groupId);
};

// 双击进入编辑模式
const editTag = (index) => {
  editingTagIndex.value = index;
  nextTick(() => {
    const tag = document.querySelectorAll('.el-tag')[index];
    if (tag) {
      // 双击时选中标签内容
      const range = document.createRange();
      const selection = window.getSelection();
      range.selectNodeContents(tag);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
};

// 保存标签内容
const saveTag = (index) => {
  const tagElement = document.querySelectorAll('.el-tag')[index];
  if (tagElement) {
    const newTagContent = tagElement.textContent.trim();
    if (!newTagContent) return; // 如果内容为空，不保存

    // 检查是否重复
    const isDuplicate = classGroupNameList.value.some(group => group.groupName === newTagContent && group.groupId !== classGroupNameList.value[index].groupId);
    if (isDuplicate) {
      ElMessage.error('标签内容不能重复');
      // 恢复原来的标签内容
      tagElement.textContent = classGroupNameList.value[index].groupName;
    } else {
      // 更新标签内容
      classGroupNameList.value[index].groupName = newTagContent;
      editingTagIndex.value = null; // 退出编辑状态
    }
  }
};

// 监听点击标签外部的事件，保存修改内容
const saveOnClickOutside = () => {
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.el-tag') && editingTagIndex.value !== null) {
      saveTag(editingTagIndex.value);
    }
  });
};

// 处理表格的选中项
const handleSelectionChange = (selection) => {
  console.log('Selected items:', selection);
};

/**
 * 表单重置
 * @param dialogTitleValue        dialog标题
 * @param dialogBtnTxtValue       dialog按钮
 * @param isOpenDialogValue       是否打开dialog
 * @param classGroupNameListValue 班级小组名称列表
 * @param classStuFormValue     班级学生小组form
 */
function onDialogValue(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue,
                       classGroupNameListValue, classStuGroupFormValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value = dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  classGroupNameList.value = classGroupNameListValue;
  claStuGroupForm.value = classStuGroupFormValue;
}

defineExpose({
  onDialogValue
})
onMounted(()=>{
  saveOnClickOutside();
})


</script>

<style lang="scss" scoped>
.edit_cls_group_dialog {
  width: 100%;

  .table_container {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 150px);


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

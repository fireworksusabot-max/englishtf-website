<!--修改学生信息对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body
             :width="isDesktop? '50vw':(isTablet? '80vw':'98vw')" @close="cancel">
    <el-form ref="typeRef" :model="stuForm" :rules="rules" label-width="80px">
      <el-form-item label="账号状态" label-width="120" prop="studentAccountStatus">
        <el-tag type="primary" v-if="stuForm.studentAccountStatus ===  '0'">正常</el-tag>
        <el-tag type="danger" v-if="stuForm.studentAccountStatus ===  '1'">封禁</el-tag>
      </el-form-item>
      <el-form-item label="账号" label-width="120" prop="userName">
        <el-input v-model="stuForm.userName" :disabled="true"/>
      </el-form-item>
      <!--<el-form-item label="班级名称" label-width="120" prop="className">-->
      <el-form-item label="小组名称" label-width="120" prop="className">
        <el-input v-model="stuForm.className" :disabled="true"/>
      </el-form-item>
      <!--<el-form-item label="学生学号" label-width="120" prop="studentNumber">-->
      <el-form-item label="小组成员学号" label-width="120" prop="studentNumber">
        <el-input v-model="stuForm.studentNumber"/>
      </el-form-item>
      <!--<el-form-item label="学生姓名" label-width="120" prop="studentName">-->
      <el-form-item label="小组成员姓名" label-width="120" prop="studentName">
        <el-input v-model="stuForm.studentName"/>
      </el-form-item>
      <el-form-item label="性别" label-width="120" prop="studentSex">
        <el-select v-model="stuForm.studentSex">
          <el-option label="男" value="0" />
          <el-option label="女" value="1" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handleEditStuInfo">{{ dialogBtnTxt }}</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>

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

import {editStuInfo} from "@/api/teacher/classManage/studentInfoController.js";
import {ElMessage} from "element-plus";

const classTeacherName = ref(""); // 班级教师
const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const stuForm = ref({});        // 班级form
const initStuForm = ref()
const emit = defineEmits([]);
function cancel() {
  stuForm.value = JSON.parse(JSON.stringify(initStuForm.value)); // 深拷贝恢复
  isOpenDialog.value = false;
}
/** 保存学生信息 */
function handleEditStuInfo() {
  editStuInfo(stuForm.value).then(res=>{
    if (res.code === 200) {
      emit('handleGetStuList');
      ElMessage.success(res.msg);
      isOpenDialog.value = false;
    } else {
      ElMessage.error(res.msg)
    }
  })
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param dialogBtnTxtValue      dialog按钮
 * @param isOpenDialogValue     是否打开dialog
 * @param classFormValue        班级form
 */
function onDialogValue(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue, classFormValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value= dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  stuForm.value = JSON.parse(JSON.stringify(classFormValue));
  initStuForm.value = JSON.parse(JSON.stringify(classFormValue));
}
defineExpose({
  onDialogValue
})
</script>

<style scoped>

</style>

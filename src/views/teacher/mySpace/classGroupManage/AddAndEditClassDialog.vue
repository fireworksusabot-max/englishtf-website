<!--添加或修改班级信息对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body
             :width="isDesktop? '50vw':(isTablet? '80vw':'98vw')"
             @close="cancel">
    <el-form ref="typeRef" :model="classForm" :rules="rules" label-width="80px">
      <!--<el-form-item label="班级头像" label-width="120" prop="classAvatar">-->
      <el-form-item label="小组头像" label-width="120" prop="classAvatar">
        <div style="width: 100%;">
          <el-row>
            <el-col :span="24">
              <classAvatar/>
            </el-col>
            <!--<el-col :span="4">-->
            <!--  <el-avatar :size="100" :src="classForm.classAvatar"/>-->
            <!--</el-col>-->
            <!--<el-col :span="20" style="padding-left: 10px; padding-top: 30px">-->
            <!--  <el-row style="color: #1c84c6; cursor: pointer">点击修改头像</el-row>-->
            <!--  <el-row>支持jpg/jpeg/gif/png格式,建议单张图片不超过4M</el-row>-->
            <!--</el-col>-->
          </el-row>
        </div>
      </el-form-item>
      <!--<el-form-item label="班级名称" label-width="120" prop="className">-->
      <el-form-item label="小组名称" label-width="120" prop="className">
        <!--<el-input v-model="classForm.className" placeholder="请输入班级名称(限25个字)"/>-->
        <el-input v-model="classForm.className" placeholder="请输入小组名称(限25个字)"/>
      </el-form-item>
      <el-form-item label="创建人" label-width="120" prop="classTeacherName">
        <el-input v-model="classForm.classTeacherName" placeholder="请输入班级名称(限25个字)"/>
      </el-form-item>
      <!--<el-form-item v-if="classForm.createTime"  label="班级Code" label-width="120" prop="classCode">-->
      <el-form-item v-if="classForm.createTime"  label="小组Code" label-width="120" prop="classCode">
        <div style="display: flex; align-items: center;">
          <el-input v-model="classForm.classCode" :disabled="true"/>
          <!-- 复制图标 -->
          <el-tooltip effect="dark" content="点击复制"  placement="top">
            <el-button @click="copyToClipboard(classForm.classCode)" type="text" class="copy-icon-button">
              <el-icon><DocumentCopy /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </el-form-item>
      <el-form-item v-if="classForm.createTime"  label="创建时间" label-width="120" prop="createTime">
        <el-input v-model="classForm.createTime" :disabled="true"/>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submitForm">{{ dialogBtnTxt }}</el-button>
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


import {ElMessage} from "element-plus";
import classAvatar from '@/views/teacher/mySpace/classGroupManage/avatar/classAvatar.vue';
import {
  createClassInfo,
  createLowerGradeStudentInfo,
  createStudentInfoByClsCode, editClass
} from "@/api/teacher/classManage/classInfoController.js";
import useClassInfoStore from "@/store/modules/classInfo.js";

// 定义 emit 事件
const classInfoStore = useClassInfoStore();
const emit = defineEmits(["call-get-class-list-dialog"]);
const classTeacherName = ref(""); // 班级教师
const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const classForm = ref({});        // 班级form
const addParams = ref({
  className: '',
  classTeacherName: '',
  classAvatar: ''
})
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

/**
 * 创建班级
 */
function submitForm() {
  switch (dialogTitle.value) {
    case '新建学习小组': {
      addParams.value.className = classForm.value.className
      addParams.value.classTeacherName = classForm.value.classTeacherName
      addParams.value.classAvatar = classInfoStore.classInfo.classAvatar
      callCreateClass(addParams.value)
      break;
    }
    case '编辑小组信息': {
      callEditClass(classForm.value)
      break;
    }
  }
}

// 新建班级
function callCreateClass(value) {
  createClassInfo(value).then(res=>{
    if (res.code === 200) {
      ElMessage.success(res.msg);
      callParentMethod();
    } else {
      ElMessage.error(res.msg)
    }
  })
}
// 修改班级
function callEditClass(value) {
  editClass(value).then(res=>{
    if (res.code === 200) {
      ElMessage.success(res.msg)
      callParentMethod();
    } else {
      ElMessage.error(res.msg)
    }
  })
}
// 取消
function cancel() {
  classInfoStore.resetClassInfo()
  callParentMethod();
}
// 调用父组件
function callParentMethod() {
  emit('call-get-class-list-dialog');
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param dialogBtnTxtValue     按钮标题
 * @param isOpenDialogValue     是否打开dialog
 * @param classFormValue        班级form
 */
function reset(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue, classFormValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value= dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  classForm.value = classFormValue;
  classInfoStore.classInfo = classFormValue;
  // ClassAvatar.value.initAvatarReset(classFormValue.classAvatar);

}
defineExpose({
  reset
})
</script>

<style scoped>

</style>

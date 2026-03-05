<!--【教师/学生】添加码信息对话框-->
<template>
  <el-dialog
      v-model="isOpenDialog"
      :title="dialogTitle"
      append-to-body
      :width="isMobile ? '96vw' : isTablet ? '64vw' : '50vw'"
      @close="onCancel">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item :label="labelTxt" label-width="120" prop="code">
        <el-input v-model="form.code" :placeholder="placeholderTxt" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancel">取 消</el-button>
        <el-button type="primary" @click="submitForm(form.code)">{{ dialogBtnTxt }}</el-button>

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
import {createStudentInfoByClsCode} from "../../../api/teacher/classManage/classInfoController.js";


const formRef = ref();
const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const labelTxt = ref("");         // 表单label文本
const placeholderTxt = ref("");   // 表单label提示文本
let PRE_PLACEHOLDER_TXT = '请输入';
const form = ref({
  code: ''
});



// 表单校验规则
const rules = computed(() => {
  const message = labelTxt.value === '好友码' ? '请输入好友码' : '请输入小组码';
  return {
    code: [
      { required: true, message: message, trigger: 'blur' }
    ]
  };
});

function initForm() {
  form.value.code = '';
}
/** 取消 */
const onCancel = async () => {
  await nextTick();
  initForm();

  if (formRef.value) {
    formRef.value.clearValidate();
  } else {
    console.warn('formRef is not initialized')
  }
  isOpenDialog.value = false;
}

/** 正确 */
function submitForm(code) {
  formRef.value.validate((valid) => {
    if (valid) {

      switch (labelTxt.value) {
        // case '班级码': {
        case '小组码': {
          let req = {
            'classCode': code
          };
          createStudentInfoByClsCode(req).then(res=>{
            if (res.code === 200) {
              ElMessage.success(res.msg);
              isOpenDialog.value = false;
            }
            else  ElMessage.error(res.msg)

          })
          break;
        } case '好友码': {

          break;
        }
      }
    } else {
      // 表单验证失败，提示错误
      ElMessage.error('请正确填写表单数据');
    }
  });
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param labelTxtValue         label标题
 * @param dialogBtnTxtValue     按钮标题
 * @param isOpenDialogValue     是否打开dialog
 */
function reset(dialogTitleValue, labelTxtValue, dialogBtnTxtValue, isOpenDialogValue) {
  dialogTitle.value = dialogTitleValue;
  labelTxt.value = labelTxtValue;
  placeholderTxt.value = PRE_PLACEHOLDER_TXT + labelTxtValue;
  dialogBtnTxt.value= dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;

}
defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
.verification-btn {
  background-color: #409EFF !important;
  border-color: #409EFF !important;
  color: #fff !important;

  &:disabled {
    background-color: #dcdfe6 !important;
    border-color: #dcdfe6 !important;
    color: #fff !important;
  }
}
</style>

<template>
  <div class="init_psw">
    <el-drawer
        :size="isDesktop? '30%':(isTablet? '50%':'90%')"
        v-model="isOpenDialog"
        :before-close="handleClose"
        title="初始化密码"
    >
      <el-row v-if="!isMobile">
        <el-col :span="5">password:</el-col>
        <el-col :span="19">
          <el-input clearable v-model="initPswValue" show-password type="password"/>
        </el-col>
      </el-row>
      <el-row v-if="isMobile">
        <el-col :span="7">password:</el-col>
        <el-col :span="17">
          <el-input clearable v-model="initPswValue" show-password type="password"/>
        </el-col>
      </el-row>
      <template #footer>
        <el-row style="float: right">
          <el-button type="danger" @click="handleInitPsw(initPswValue)">
            初始化密码
          </el-button>
        </el-row>
      </template>
    </el-drawer>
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

import {initStuPsw} from "../../../../api/teacher/classManage/classStudentInfoController.js";
import {ElMessage} from "element-plus";

const dialogVisible = ref(false)
const isOpenDialog = ref(false);
const initPswValue = ref('');
const studentValue = ref();
const reqParam = ref({
  studentClassId: '',
  studentId: '',
  studentPsw: ''
})

function handleClose() {
  initPswValue.value = ''
  isOpenDialog.value = false;
}

// 初始化密码
function handleInitPsw(psw) {
  if (psw === null || psw === '') {
    ElMessage.warning("还没有填写该成员的初始化密码哦~")
  } else {
    reqParam.value.studentPsw = psw;
    initStuPsw(reqParam.value).then(res => {
      if (res.code === 200) {
        handleClose()
        ElMessage.success(res.msg)
      } else {
        ElMessage.error(res.msg)
      }
    })
  }
}

/**
 * 表单重置
 * @param isOpenDialogValue     是否打开dialog
 */
function reset(isOpenDialogValue, rawValue) {
  isOpenDialog.value = isOpenDialogValue;
  reqParam.value.studentId = rawValue.studentId;
  reqParam.value.studentClassId = rawValue.studentClassId;
}

defineExpose({
  reset
})
</script>

<style scoped>
.init_psw {
  width: 100%;
  height: 100%;
}
</style>

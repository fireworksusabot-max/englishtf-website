<!--添加或修改班级信息对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body width="50vw" @close="onCancel">
    <el-form ref="formRef" :model="emailForm" :rules="rules" label-width="80px">
      <el-form-item label="邮箱地址" label-width="120" prop="email">
        <el-input v-model="emailForm.email" :disabled="isCounting" placeholder="请输入邮箱地址">
          <template #append>
            <el-button
                :disabled="isCounting"
                class="verification-btn"
                @click="getVerificationCode">
              {{ isCounting ? `${countdown}s后重新获取` : "获取验证码" }}
            </el-button>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="验证码" label-width="120" prop="verifyCode">
        <el-input v-model="emailForm.verifyCode" placeholder="请输入验证码"/>
      </el-form-item>

    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">{{ dialogBtnTxt }}</el-button>

      </div>
    </template>
  </el-dialog>

</template>

<script setup>

import {ElMessage} from "element-plus";
import {sendVerificationCode, verifyCode} from "../../../../api/email/emailController.js";
import useUserStore from "../../../../store/modules/user.js";

const userStore = useUserStore();
const formRef = ref();
const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const emailForm = ref({
  email: '',
  verifyCode: ''
});


// 定义倒计时和按钮禁用状态
const countdown = ref(0);
const isCounting = ref(false);

// 验证码获取函数
const getVerificationCode = () => {
  if (isCounting.value) return;

  if (isEmail(emailForm.value.email)) {
    // 邮箱验证成功后的操作
    // 启动倒计时
    countdown.value = 180;
    isCounting.value = true;

    const timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) {
        clearInterval(timer);
        isCounting.value = false;
      }
    }, 1000);

    // 发送验证码
    let reqParam = {email: emailForm.value.email}
    sendEmail(reqParam);
  } else {
    // 表单验证失败，提示错误
    ElMessage.error('请正确填写邮箱地址');
  }
};

// 校验是否为邮箱
function isEmail(value) {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return emailRegex.test(value);
}

// 发送验证码
function sendEmail(value) {
  sendVerificationCode(value).then(res => {
    if (res.code === 200) {
      ElMessage.success(res.msg)
    } else {
      countdown.value = 0;
      isCounting.value = false;
      ElMessage.error(res.msg)
      emailForm.value.verifyCode = ''
    }
  })
}

// 表单校验规则
const rules = ref({
  email: [
    {required: true, message: '请输入邮箱地址', trigger: 'blur'},
    {
      pattern: /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+\.[a-zA-Z]{2,4}$/,
      message: '请输入正确的邮箱地址',
      trigger: 'blur'
    }
  ],
  verifyCode: [
    {required: true, message: '请输入验证码', trigger: 'blur'}
  ]
});

function initForm() {
  countdown.value = 0;
  isCounting.value = false;
}

/** 取消 */
const onCancel = async () => {
  await nextTick();
  initForm();
  if (formRef.value) {
    formRef.value.resetFields();
  } else {
    console.warn('formRef is not initialized')
  }
  isOpenDialog.value = false;
}

/** 正确提交验证 */
function submitForm() {
  formRef.value.validate((valid) => {
    if (valid) {
      // 表单验证成功后的操作
      verifyCode(emailForm.value).then(res=>{
        if (res.code === 200) {
          userStore.setEmail(emailForm.value.email);
          ElMessage.success(res.msg)
          isOpenDialog.value = false;
        } else {
          ElMessage.error(res.msg)
        }
      })
      // 提交表单的逻辑，比如调用 API 或其他操作
    } else {
      // 表单验证失败，提示错误
      ElMessage.error('请正确填写表单数据');
    }
  });
}

/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param dialogBtnTxtValue     按钮标题
 * @param isOpenDialogValue     是否打开dialog
 */
function reset(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value = dialogBtnTxtValue;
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

<template>
   <el-form ref="pwdRef" :model="user" :rules="rules" label-width="136px">
      <el-form-item label="old password" prop="oldPassword">
         <el-input v-model="user.oldPassword" placeholder="Please enter your old password" type="password" show-password />
      </el-form-item>
      <el-form-item label="new password" prop="newPassword">
         <el-input v-model="user.newPassword" placeholder="Please enter a new password" type="password" show-password />
      </el-form-item>
      <el-form-item label="confirm password" prop="confirmPassword">
         <el-input v-model="user.confirmPassword" placeholder="Please confirm your new password" type="password" show-password/>
      </el-form-item>
      <el-form-item>
      <el-button type="primary" @click="submit">Save</el-button>
      <el-button type="danger" @click="close">Close</el-button>
      </el-form-item>
   </el-form>
</template>

<script setup>
import { updateUserPwd } from "@/api/system/user";

const { proxy } = getCurrentInstance();

const user = reactive({
  oldPassword: undefined,
  newPassword: undefined,
  confirmPassword: undefined
});

const equalToPassword = (rule, value, callback) => {
  if (user.newPassword !== value) {
    callback(new Error("两次输入的密码不一致"));
  } else {
    callback();
  }
};
const rules = ref({
  oldPassword: [{ required: true, message: "旧密码不能为空", trigger: "blur" }],
  newPassword: [{ required: true, message: "新密码不能为空", trigger: "blur" }, { min: 6, max: 20, message: "长度在 6 到 20 个字符", trigger: "blur" }, { pattern: /^[^<>"'|\\]+$/, message: "不能包含非法字符：< > \" ' \\\ |", trigger: "blur" }],
  confirmPassword: [{ required: true, message: "确认密码不能为空", trigger: "blur" }, { required: true, validator: equalToPassword, trigger: "blur" }]
});



/** 提交按钮 */
function submit() {
  proxy.$refs.pwdRef.validate(valid => {
    if (valid) {
      updateUserPwd(user.oldPassword, user.newPassword).then(response => {
        proxy.$modal.msgSuccess("修改成功");
      });
    }
  });
};
/** 关闭按钮 */
function close() {
  proxy.$tab.closePage();
};

/** 重置 */
function reset() {
  proxy.$refs.pwdRef.resetFields();
}
defineExpose({
  reset
})
</script>

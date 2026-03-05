<!--[个人信息中心]_信息绑定-->
<template>
   <el-form ref="userRef" :model="form" :rules="rules" label-width="80px">
      <!--<el-form-item label="用户昵称" prop="nickName">-->
      <!--   <el-input v-model="form.nickName" maxlength="30" />-->
      <!--</el-form-item>-->
     <el-form-item label="Email" prop="email">
       <el-row style="width: 100%">
         <el-col :span="24" style="position: relative;">
           <el-input v-model="userStore.email" disabled maxlength="50" style="width: calc(100% - 60px);"/>
           <el-button v-if="userStore.email" type="danger"  style="float: right;" @click="onUnBindEmail">unbind</el-button>
           <el-button v-else type="primary" style="float: right;" @click="onBindEmail">bind</el-button>
         </el-col>
       </el-row>
     </el-form-item>
     <el-form-item label="WeChat" prop="WeChat">
       <el-row style="width: 100%">
         <el-col :span="24" style="position: relative;">
           <el-input v-model="form.WeChat" disabled maxlength="50" style="width: calc(100% - 60px);"/>
           <el-button v-if="form.WeChat"  type="danger" style="float: right;" @click="onUnBindWeChat" disabled>unbind</el-button>
           <el-button v-else type="primary" style="float: right;" @click="onBindWeChat" disabled>bind</el-button>
         </el-col>
       </el-row>
     </el-form-item>
      <el-form-item label="Gender">
         <el-radio-group v-model="form.sex">
            <el-radio label="0">Man</el-radio>
            <el-radio label="1">Woman</el-radio>
         </el-radio-group>
      </el-form-item>
      <el-form-item>
      <el-button type="primary" @click="submit">Save</el-button>
      <el-button type="danger" @click="close">Close</el-button>
      </el-form-item>
   </el-form>

  <!-- 绑定邮箱-START -->
  <AddEmailDialog ref="addEmailDialog"/>
  <!-- 绑定邮箱-END -->

  <!-- 解绑-START -->
  <el-dialog v-model="isUnBindDialog" :title="dialogTitle" append-to-body width="50vw" @close="onCancelDialog">
    Are you sure you want to {{dialogTitle}}?
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancelDialog">Cancel</el-button>
        <el-button type="primary" @click="onUnBindHandle(dialogTitle)">Confirm</el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 解绑-END -->

  <!-- 绑定WeChat-START -->
  <AddWeChatDialog ref="addWeChatDialog"/>
  <!-- 绑定WeChat-END -->
</template>

<script setup>
import { updateUserProfile } from "@/api/system/user";
import AddEmailDialog from '@/views/system/user/profile/AddEmailDialog.vue';
import AddWeChatDialog from '@/views/system/user/profile/AddWeChatDialog.vue';
import useUserStore from "../../../../store/modules/user.js";
import {unbindEmail} from "../../../../api/email/emailController.js";
import {ElMessage} from "element-plus";

const userStore = useUserStore();
const addEmailDialog = ref();
const addWeChatDialog = ref();
const isUnBindDialog = ref(false);
const dialogTitle = ref('');
const props = defineProps({
  user: {
    type: Object
  }
});

const { proxy } = getCurrentInstance();

const form = ref({});
const rules = ref({
  nickName: [{ required: true, message: "用户昵称不能为空", trigger: "blur" }],
});


/** 绑定邮箱 */
function onBindEmail() {
  addEmailDialog.value.reset("绑定邮箱", "确定", true);
}

/** 解绑邮箱 */
function onUnBindEmail() {
  dialogTitle.value = "解绑邮箱";

  isUnBindDialog.value = true;
}
/** 取消解绑 */
function onCancelDialog() {
  dialogTitle.value = "";
  isUnBindDialog.value = false;
}
/** 解绑操作 */
function onUnBindHandle(value) {

  if ("解绑邮箱" === value) {
    unbindEmail().then(res=>{
      if (res.code === 200) {
        userStore.setEmail("");
        ElMessage.success(res.msg)
        isUnBindDialog.value = false;
      } else {
        ElMessage.error(res.msg)
      }
    })
  } else if ("解绑微信" === value) {
    // todo: 解绑微信逻辑
  }

}
/** 绑定微信 */
function onBindWeChat() {
  addWeChatDialog.value.reset("绑定微信", "确定", true);
}

/** 解绑微信 */
function onUnBindWeChat() {
  isUnBindDialog.value = true;
  dialogTitle.value = "解绑微信";
}


/** 提交按钮 */
function submit() {
  proxy.$refs.userRef.validate(valid => {
    if (valid) {
      updateUserProfile(form.value).then(response => {
        proxy.$modal.msgSuccess("修改成功");
        props.user.phonenumber = form.value.phonenumber;
        props.user.email = form.value.email;
      });
    }
  });
};

/** 关闭按钮 */
function close() {
  proxy.$tab.closePage();
};

// 回显当前登录用户信息
watch(() => props.user, user => {
  if (user) {
    form.value = { nickName: user.nickName, phonenumber: user.phonenumber, email: user.email, sex: user.sex,  };
  }
},{ immediate: true });
</script>

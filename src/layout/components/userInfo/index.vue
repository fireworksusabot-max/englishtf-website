<template>
  <div class="user_info">
    <!--PC端_START-->
    <el-row v-if="isDesktop" :gutter="20">
      <el-col :span="6" :xs="24">
        <el-card class="user_info_card">
          <template v-slot:header>
            <div class="clearfix">
              <span>Person Info</span>
            </div>
          </template>
          <div>
            <div class="text-center">
              <userAvatar />
            </div>
            <ul class="list-group list-group-striped">
              <li class="list-group-item">
                <svg-icon icon-class="user" />
                <span>UserName</span>
                <!--<div class="pull-right">{{ state.user.userName }}</div>-->
                <div class="pull-right">{{ userStore.user.userName }}</div>
              </li>
              <li class="list-group-item" style="position: relative;">
                <img src="@/assets/images/share_code.png" height="18"/>
                <span>FriendCode</span>
                <div class="pull-right" style="color: #1c84c6">
                  <span style="position: relative;font-size: 15px">{{userStore.friendCode}}</span>
                  <!-- 复制图标 -->
                  <el-tooltip class="item" effect="dark" content="Click to copy" placement="top">
                    <el-button @click="copyToClipboard(userStore.friendCode)" type="text" class="copy-icon-button">
                      <el-icon><DocumentCopy /></el-icon>
                    </el-button>
                  </el-tooltip>
                </div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="email" />Email
                <!--<div class="pull-right">{{ state.user.email }}</div>-->
                <div class="pull-right">{{ userStore.email }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="tree" />WeChat
                <!--<div class="pull-right" v-if="state.user.dept">{{ state.user.dept.deptName }} / {{ state.postGroup }}</div>-->
                <div class="pull-right">{{ userStore.user.WeChat }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="peoples" />Role
                <!--<div class="pull-right">{{ state.roleGroup }}</div>-->
                <div class="pull-right">{{ userStore.roleGroup }}</div>
              </li>
              <!--<li class="list-group-item">-->
              <!--  <svg-icon icon-class="date" />创建日期-->
              <!--  <div class="pull-right">{{ state.user.createTime }}</div>-->
              <!--</li>-->
            </ul>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18" :xs="24">
        <el-card>
          <template v-slot:header>
            <div class="clearfix">
              <span>Basic Information</span>
            </div>
          </template>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="Basic Information" name="userinfo">
              <userInfo :user="state.user" />
            </el-tab-pane>
            <el-tab-pane label="Change Password" name="resetPwd">
              <resetPwd ref="reSetPwd"/>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
    <!--PC端_END-->

    <!--iPad端_START-->
    <el-row v-if="isTablet" :gutter="1">
      <el-col :span="8" :xs="24">
        <el-card class="user_info_card">
          <template v-slot:header>
            <div class="clearfix">
              <span>Person Info</span>
            </div>
          </template>
          <div>
            <div class="text-center">
              <userAvatar />
            </div>
            <ul class="list-group list-group-striped">
              <li class="list-group-item">
                <svg-icon icon-class="user" />
                <span>UserName</span>
                <!--<div class="pull-right">{{ state.user.userName }}</div>-->
                <div class="pull-right">{{ userStore.user.userName }}</div>
              </li>
              <li class="list-group-item" style="position: relative;">
                <img src="@/assets/images/share_code.png" height="18"/>
                <span>FriendCode</span>
                <div class="pull-right" style="color: #1c84c6">
                  <span style="position: relative;font-size: 15px">{{userStore.friendCode}}</span>
                  <!-- 复制图标 -->
                  <el-tooltip class="item" effect="dark" content="Click to copy" placement="top">
                    <el-button @click="copyToClipboard(userStore.friendCode)" type="text" class="copy-icon-button">
                      <el-icon><DocumentCopy /></el-icon>
                    </el-button>
                  </el-tooltip>
                </div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="email" />Email
                <!--<div class="pull-right">{{ state.user.email }}</div>-->
                <div class="pull-right">{{ userStore.email }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="tree" />WeChat
                <!--<div class="pull-right" v-if="state.user.dept">{{ state.user.dept.deptName }} / {{ state.postGroup }}</div>-->
                <div class="pull-right">{{ userStore.user.WeChat }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="peoples" />Role
                <!--<div class="pull-right">{{ state.roleGroup }}</div>-->
                <div class="pull-right">{{ userStore.roleGroup }}</div>
              </li>
              <!--<li class="list-group-item">-->
              <!--  <svg-icon icon-class="date" />创建日期-->
              <!--  <div class="pull-right">{{ state.user.createTime }}</div>-->
              <!--</li>-->
            </ul>
          </div>
        </el-card>
      </el-col>
      <el-col :span="16" :xs="24">
        <el-card>
          <template v-slot:header>
            <div class="clearfix">
              <span>Basic Information</span>
            </div>
          </template>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="Basic Information" name="userinfo">
              <userInfo :user="state.user" />
            </el-tab-pane>
            <el-tab-pane label="Change Password" name="resetPwd">
              <resetPwd ref="reSetPwd"/>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
    <!--iPad端_END-->

    <!--移动端_START-->
    <el-row v-if="isMobile">
      <el-col :span="24">
        <el-card class="user_info_card">
          <template v-slot:header>
            <div class="clearfix">
              <span>Person Info</span>
            </div>
          </template>
          <div>
            <div class="text-center">
              <userAvatar />
            </div>
            <ul class="list-group list-group-striped">
              <li class="list-group-item">
                <svg-icon icon-class="user" />
                <span>UserName</span>
                <!--<div class="pull-right">{{ state.user.userName }}</div>-->
                <div class="pull-right">{{ userStore.user.userName }}</div>
              </li>
              <li class="list-group-item" style="position: relative;">
                <img src="@/assets/images/share_code.png" height="18"/>
                <span>FriendCode</span>
                <div class="pull-right" style="color: #1c84c6">
                  <span style="position: relative;font-size: 15px">{{userStore.friendCode}}</span>
                  <!-- 复制图标 -->
                  <el-tooltip class="item" effect="dark" content="Click to copy" placement="top">
                    <el-button @click="copyToClipboard(userStore.friendCode)" type="text" class="copy-icon-button">
                      <el-icon><DocumentCopy /></el-icon>
                    </el-button>
                  </el-tooltip>
                </div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="email" />Email
                <!--<div class="pull-right">{{ state.user.email }}</div>-->
                <div class="pull-right">{{ userStore.email }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="tree" />WeChat
                <!--<div class="pull-right" v-if="state.user.dept">{{ state.user.dept.deptName }} / {{ state.postGroup }}</div>-->
                <div class="pull-right">{{ userStore.user.WeChat }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="peoples" />Role
                <!--<div class="pull-right">{{ state.roleGroup }}</div>-->
                <div class="pull-right">{{ userStore.roleGroup }}</div>
              </li>
              <!--<li class="list-group-item">-->
              <!--  <svg-icon icon-class="date" />创建日期-->
              <!--  <div class="pull-right">{{ state.user.createTime }}</div>-->
              <!--</li>-->
            </ul>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18" :xs="24">
        <el-card>
          <template v-slot:header>
            <div class="clearfix">
              <span>Basic Information</span>
            </div>
          </template>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="Basic Information" name="userinfo">
              <userInfo :user="state.user" />
            </el-tab-pane>
            <el-tab-pane label="Change Password" name="resetPwd">
              <resetPwd ref="reSetPwd"/>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
    <!--移动端_END-->
  </div>
</template>

<script setup name="Profile">
import {useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints({
  mobile: 768,    // < 768px 视为移动端
  tablet: 992,   // 768-992 视为平板
  desktop: 1200   // > 992 视为PC
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px


import userAvatar from "@/views/system/user/profile/userAvatar.vue";
import userInfo from "@/views/system/user/profile/userInfo.vue";
import resetPwd from "@/views/system/user/profile/resetPwd.vue";
import { getUserProfile } from "@/api/system/user";
import {ElMessage} from "element-plus";
import useUserStore from '@/store/modules/user'

const reSetPwd = ref();
const activeTab = ref("userinfo");
const friendCode = ref('');
const userStore = useUserStore()
watch(activeTab, (newTab, oldTab) => {
  if (newTab === 'userinfo') {
    getUser()
  }
  if (newTab === 'resetPwd') {
   reSetPwd.value.reset()
  }
});

// 复制功能
const copyToClipboard = (value) => {
  // 使用 Clipboard API
  navigator.clipboard.writeText(value)
      .then(() => {
        // 提示用户复制成功
        ElMessage.success('Friend code has been copied.');
      })
      .catch(err => {
        ElMessage.error('Copy failed. Please try again!！');
        console.error('Copy failed:', err);
      });
};
const state = reactive({
  user: {},
  roleGroup: {},
  postGroup: {}
});

function getUser() {
  getUserProfile().then(response => {
    // console.log('用户信息')
    // console.log(response)
    userStore.user = response.data;
    userStore.roleGroup = response.roleGroup;
    state.user = response.data;
    // state.roleGroup = response.roleGroup;
    // state.postGroup = response.postGroup;
  });
};

getUser();
</script>
<style lang="scss" scoped>
.list-group-item .copy-icon-button {
  position: absolute;
  top: -4px; /* 根据实际需求调整位置 */
  right: -15px; /* 根据实际需求调整位置 */
}

.user_info {
  width: 100%;
}

</style>

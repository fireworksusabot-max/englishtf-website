<!--[教师]-【我的空间】-【被邀请码】-->
<template>
  <div class="invited_code">

    <!--card-START-->
    <el-row :justify="'center'">
      <el-col :span="isMobile? '22':'12'">
        <el-card class="invited_code_card">
          <template #header>
            <div class="card-header">
              <span>邀请码</span>
            </div>
          </template>

          <el-row :justify="'center'" style="justify-content: center;align-items: center">
            <el-col :span="isMobile?'22':'14'">
              <div class="invitation-card">
                <div class="top-strip"></div>
                <div class="content">
                  <p>请复制以下邀请码加好友</p>
                  <h2>
                    <span style="color:#000;">加好友码：</span>
                    <span style="color: #f1050b">{{ friendCode }}</span>
                    <!--复制图标-START-->
                    <!-- 复制图标 -->
                    <el-tooltip class="item" effect="dark" content="点击复制" placement="top">
                      <el-button @click="copyToClipboard" type="text" class="copy-icon-button">
                        <el-icon><DocumentCopy /></el-icon>
                      </el-button>
                    </el-tooltip>
                    <!--复制图标-END-->

                  </h2>
                </div>
                <div class="bottom-strip"></div>
                <div class="buttons">
                  <el-button type="primary" class="btn-right" @click="onAddClass">加入学习小组</el-button>
                  <el-button type="primary" class="btn-left" @click="onAddFriend">添加好友</el-button>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-card>

      </el-col>
    </el-row>
    <!--card-END-->

    <!--添加码弹窗-START-->
    <AddInvitedCodeDialog ref="addInvitedCodeDialog"/>
    <!--添加码弹窗-END-->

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

import { ref } from 'vue';
import {ElMessage} from "element-plus";
import AddInvitedCodeDialog from '@/layout/components/codeInfo/AddInvitedCodeDialog.vue';

const friendCode = ref('qw246536');
const addInvitedCodeDialog = ref();

/** 添加好友 */
function onAddFriend() {
  ElMessage.warning("【添加好友】module正在开发中~")
  // addInvitedCodeDialog.value.reset("添加好友", "好友码", "发送", true);
}
/** 加入班级 */
function onAddClass() {
  addInvitedCodeDialog.value.reset("加入学习小组", "小组码", "发送", true);
}

// 复制功能
const copyToClipboard = () => {
  // 使用 Clipboard API
  navigator.clipboard.writeText(friendCode.value)
      .then(() => {
        // 提示用户复制成功
        ElMessage.success('好友码已复制!');
      })
      .catch(err => {
        ElMessage.error('复制失败，请重试！');
        console.error('复制失败:', err);
      });
};
</script>

<style lang="scss" scoped>
.invited_code {
  padding: 10px;
  width: 100%;
  height: 100%;

  .invited_code_card {
    height: 480px;

  }
}

.invitation-card {
  color: #0e0e0e;
  width: 300px;
  background-color: #eeebeb;
  border-radius: 5px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.top-strip,
.bottom-strip {
  height: 20px;
  background-image: linear-gradient(to right, #00b2ff, #03c1ff);
  border-top-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.content {
  padding: 16px;
  text-align: center;
}

.content p {
  margin: 0;
  font-size: 14px;
}

.content h2 {
  margin-top: 10px;
}

.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}

.buttons .el-button {
  width: 45%;
}
</style>

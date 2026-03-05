<!--[学生]--【Code】-->
<template>
  <div class="message_info">
    <el-drawer
        :size="isMobile ? '80%' : isTablet ? '50%' : '30%'"
        v-model="isOpenDialog"
        :before-close="handleClose"
        :title="dialogTitle"
    >
      <!--PC_iPad端_START-->
      <div v-if="!isMobile" class="invited_code">
        <el-row>
          <el-col :span="24">
            <el-card class="invited_code_card">
              <template #header>
                <div class="card-header">
                  <span>邀请码</span>
                </div>
              </template>

              <!--<el-row :justify="'center'" style="justify-content: center;align-items: center">-->
              <el-row :justify="'center'" style="justify-content: center;align-items: center">
                <el-col :span="20">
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
                      <!--<el-button type="primary" class="btn-right" @click="onAddClass">加入班级</el-button>-->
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
      <!--PC_iPad端_END-->

      <!--移动端_START-->
      <div v-if="isMobile" class="invited_code">
        <el-row>
          <el-col :span="24">
            <el-card class="invited_code_card">
              <template #header>
                <div class="card-header">
                  <span>邀请码</span>
                </div>
              </template>

              <el-row :justify="'center'" style="justify-content: center;align-items: center">
                <el-col :span="22">
                  <div class="invitation-card">
                    <div class="top-strip"></div>
                    <div class="content">
                      <p>请复制以下邀请码加好友</p>
                      <h4>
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

                      </h4>
                    </div>
                    <div class="bottom-strip"></div>
                    <div class="buttons">
                      <!--<el-button type="primary" size="small" class="btn-right" @click="onAddClass">加入班级</el-button>-->
                      <el-button type="primary" size="small" class="btn-right" @click="onAddClass">加入学习小组</el-button>
                      <el-button type="primary" size="small" class="btn-left" @click="onAddFriend">添加好友</el-button>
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
      <!--移动端_END-->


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

import FriendMsg from '@/layout/components/messageInfo/FriendMsg.vue';
import ClassMsg from '@/layout/components/messageInfo/ClassMsg.vue';
import SysMsg from '@/layout/components/messageInfo/SysMsg.vue';

const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
import {ref, h} from 'vue'
import {ElMessage} from "element-plus";
import AddInvitedCodeDialog from '@/layout/components/codeInfo/AddInvitedCodeDialog.vue';

const activeName = ref('friendMsg');
const isShowFriendMsg = ref(true);
const isShowClassMsg = ref(false);
const isShowSysMsg = ref(false);
const tabList = ref([
  {id: "1", name: "好友通知", label: "friendMsg", isShowPoint: true},
  // {id: "2", name: "班级通知", label: "classMsg", isShowPoint: false},
  {id: "2", name: "学习小组通知", label: "classMsg", isShowPoint: false},
  {id: "3", name: "系统通知", label: "sysMsg", isShowPoint: true},
]);

/** 初始化show状态 */
function resetIsShow() {
  isShowFriendMsg.value = false;
  isShowClassMsg.value = false;
  isShowSysMsg.value = false;
}

/** 点击tab触发事件 */
function handleTabClick(tab) {
  resetIsShow();
  let tabName = tab.props.name;

  if (tabName === 'friendMsg') {
    isShowFriendMsg.value = true;
  } else if (tabName === 'classMsg') {
    isShowClassMsg.value = true;
  } else if (tabName === 'sysMsg') {
    isShowSysMsg.value = true;
  }

  activeName.value = tabName;
}

const handleClose = () => {
  isOpenDialog.value = false;
  // console.log("quxiao")
}

/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param isOpenDialogValue     是否打开dialog
 */
function reset(dialogTitleValue, isOpenDialogValue) {
  dialogTitle.value = dialogTitleValue;
  isOpenDialog.value = isOpenDialogValue;
}

defineExpose({
  reset
})





const friendCode = ref('qw246536');
const addInvitedCodeDialog = ref();

/** 添加好友 */
function onAddFriend() {
  ElMessage.warning("【添加好友】module 正在开发中~")
  // addInvitedCodeDialog.value.reset("添加好友", "好友码", "发送", true);
}
/** 加入班级 */
function onAddClass() {
  // addInvitedCodeDialog.value.reset("加入班级", "班级码", "发送", true);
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
  @media (max-width: 768px) {
    padding: 0;
  }

  .invited_code_card {
    height: 480px;
  }
}
.message_info {
  width: 100%;
  height: 100%;
}

// 消息title
:deep(.el-drawer__header) {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin: 0;
}
</style>

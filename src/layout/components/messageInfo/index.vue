<template>
  <div class="message_info">
    <el-drawer
        :size="isMobile ? '80%' : isTablet ? '50%' : '30%'"
        v-model="isOpenDialog"
        :before-close="handleClose"
        :title="dialogTitle"
    >
      <el-row>
        <el-col :span="24">
          <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleTabClick">
            <el-tab-pane v-for="(item, index) in  tabList" :key="index" :name="item.label">
              <template #label>
                <el-badge :is-dot="item.isShowPoint" class="item">
                  {{ item.name }}
                </el-badge>
              </template>

              <!--PC_iPad端_班级通知-START-->
              <div v-if="!isMobile && showTableNum === 0 && classMsgList.length>0">
                <el-row  v-for="(item, index) in classMsgList" :key="index">

                  <!--左侧头像-START-->
                  <el-col :span="4">
                    <el-avatar v-if="!item.senderAvatar" :size="52" :src="defAva"/>
                    <el-avatar v-else :size="52" :src="BASEAPI + item.senderAvatar"/>
                  </el-col>
                  <!--左侧头像-END-->

                  <!--中间内容-START-->
                  <el-col :span="15">
                    <el-row><h4 style="font-weight: bold">{{ item.senderNickName }}</h4></el-row>
                    <el-row>
                      <span style="font-size: 14px;">
                        <!--申请加入班级【<span style="color: #f33d41"> {{ item.invitedClassName }} </span>】。-->
                        申请加入学习小组【<span style="color: #f33d41"> {{ item.invitedClassName }} </span>】。
                      </span>
                    </el-row>
                  </el-col>
                  <!--中间内容-END-->


                  <el-col :span="5">
                    <el-row style="display: flex; align-items: center; justify-content: flex-end;">
                      <span style="font-size: 14px;float: right;margin-top: 5px">{{ item.createTime}}</span>
                    </el-row>

                    <el-row style="float: right;display: flex; align-items: center; justify-content: flex-end;">
                      <!--<el-button v-if="item.isPass" disabled style="height: 22px">接受</el-button>-->
                      <!--<el-button v-else style="height: 22px" type="primary">通过</el-button>-->
                      <!--【教师】-未审核-->
                      <el-button v-if="!item.checked" style="height: 22px" type="primary" @click="onCheckPass(item.id)">通过</el-button>
                      <span v-if="item.checked" style="height: 22px;margin-top: 5px; font-size: 14px;color: #5a5e66">{{item.status}}</span>
                      <!--<el-icon style="width: 15px; margin-left: 3px; cursor: pointer">-->
                      <!--  <Delete/>-->
                      <!--</el-icon>-->
                    </el-row>
                  </el-col>
                  <el-divider/>
                </el-row>
              </div>
              <!--PC_iPad端_班级通知-END-->

              <!--移动端_班级通知-START-->
              <div v-if="isMobile && showTableNum === 0 && classMsgList.length>0">
                <el-row  v-for="(item, index) in classMsgList" :key="index">

                  <!--左侧头像-START-->
                  <el-col :span="4">
                    <el-avatar v-if="!item.senderAvatar" :size="38" :src="defAva"/>
                    <el-avatar v-else :size="38" :src="BASEAPI + item.senderAvatar"/>
                  </el-col>
                  <!--左侧头像-END-->

                  <!--中间内容-START-->
                  <el-col :span="15">
                    <el-row><h5 style="font-weight: bold">{{ item.senderNickName }}</h5></el-row>
                    <el-row>
                      <span style="font-size: 10px;">
                        <!--申请加入班级【<span style="color: #f33d41"> {{ item.invitedClassName }} </span>】。-->
                        申请加入学习小组【<span style="color: #f33d41"> {{ item.invitedClassName }} </span>】。
                      </span>
                    </el-row>
                  </el-col>
                  <!--中间内容-END-->


                  <el-col :span="5">
                    <el-row style="display: flex; align-items: center; justify-content: flex-end;">
                      <span style="font-size: 10px;float: right;margin-top: 5px">{{ item.createTime}}</span>
                    </el-row>

                    <el-row style="float: right;display: flex; align-items: center; justify-content: flex-end;">
                      <!--【教师】-未审核-->
                      <el-button v-if="!item.checked" style="height: 22px" type="primary" @click="onCheckPass(item.id)">通过</el-button>
                      <span v-if="item.checked" style="height: 22px;margin-top: 5px; font-size: 10px;color: #5a5e66">{{item.status}}</span>
                    </el-row>
                  </el-col>
                  <el-divider/>
                </el-row>
              </div>
              <!--PC_iPad端_班级通知-END-->

              <!--好友通知-START-->
              <div v-if="showTableNum === 1">
              <!--  <FriendMsg ref="friendMsg"/>-->
              </div>
              <!--好友通知-END-->

              <!-- 系统通知-START -->
              <!--<div v-if="isShowSysMsg">-->
              <!-- -->
              <!--</div>-->

              <!-- 系统通知-END -->
              <!--PC_iPad端_分页-START-->
              <el-pagination
                  v-if="!isMobile"
                  v-show="queryParams.total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :page-sizes="[10]"
                  :total="queryParams.total"
                  layout="total, sizes, prev, pager, next, jumper"
                  small="true"
                  @size-change="handleSizeChange"
                  @current-change="handleCurrentChange"
              />
              <!--PC_iPad端_分页-END-->

              <!--移动端_分页-START-->
              <el-pagination
                  v-if="isMobile"
                  v-show="queryParams.total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :page-sizes="[10]"
                  :total="queryParams.total"
                  layout="total, sizes, prev, pager, next"
                  small="true"
                  @size-change="handleSizeChange"
                  @current-change="handleCurrentChange"
              />
              <!--P移动端_分页-END-->
            </el-tab-pane>


          </el-tabs>
        </el-col>
      </el-row>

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
import {ref, h} from 'vue';
import {editClassRequestState, getClassRequestList} from "../../../api/teacher/inviteClass/classRequestController.js";
import {ElMessage} from "element-plus";

import defAva from '@/assets/images/profile.jpg'
const BASEAPI = import.meta.env.VITE_APP_BASE_API;
const friendMsg = ref();
const classMsg = ref();
const sysMsg = ref();
const showTableNum = ref(0);
const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title


const activeName = ref('classMsg');
const isShowFriendMsg = ref(true);
const isShowClassMsg = ref(false);
const isShowSysMsg = ref(false);
const tabList = ref([
  // {id: "1", name: "班级通知", label: "classMsg", isShowPoint: false},
  {id: "1", name: "学习小组通知", label: "classMsg", isShowPoint: false},
  // {id: "2", name: "好友通知", label: "friendMsg", isShowPoint: true},
  // {id: "3", name: "系统通知", label: "sysMsg", isShowPoint: true},
]);

const queryParams = ref({
  total: 0,
  pageNum: 1,
  pageSize: 10
});
const classMsgList = ref([]);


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

  if (tabName === 'classMsg') {
    getClassMsgList();
    showTableNum.value = 0;
  } else if (tabName === 'friendMsg') {
    showTableNum.value = 1;
  } else if (tabName === 'sysMsg') {
    showTableNum.value = 2;
  }

  activeName.value = tabName;
}

const handleClose = () => {
  isOpenDialog.value = false;
}

// 获取班级申请列表
function getClassMsgList() {
  getClassRequestList().then(res => {
    if (res.code === 200) {
      classMsgList.value = res.data.list;
      queryParams.value.total = res.data.total;
      queryParams.value.pageNum = res.data.pageNum;
      queryParams.value.pageSize = res.data.pageSize;
    } else {
      console.error(res.msg)
    }
  })
}
// 审核通过
function onCheckPass(id) {
  let req = {
    "id": id,
    "state": 1
  }
  editClassRequestState(req).then(res=>{
    if (res.code === 200) {
      getClassMsgList();
      ElMessage.success(res.msg)
    } else {
      ElMessage.error(res.msg)
    }
  })
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param isOpenDialogValue     是否打开dialog
 */
function reset(dialogTitleValue, isOpenDialogValue) {
  getClassMsgList()
  dialogTitle.value = dialogTitleValue;
  isOpenDialog.value = isOpenDialogValue;
}

defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
.message_info {
  width: 100%;
  height: 0%;
}

// 消息title
:deep(.el-drawer__header) {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin: 0;
}
</style>

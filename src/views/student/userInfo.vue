<template>
  <a-layout class="user_info_container">
    <div style="margin: 0;padding: 0;height:50px;background-color: #FFFFFF">
      <Header/>
    </div>

    <!--PC端_START-->
    <a-layout-content v-if="isDesktop" class="user_info_content">
      <el-row class="user_info_header">
        <!--头像-->
        <el-col :span="4">
          <a-avatar :size="120" :src="userStore.avatar" class="user_info_avatar"/>
        </el-col>
        <!--个人信息-->
        <el-col :span="18" style="padding-left: 20px;padding-top: 28px">
          <el-row>
            <span style="font-weight: bold;font-size: 20px">UserName:</span><span style="margin-left:14px;font-size: 18px">{{userStore.name}}</span>
          </el-row>
          <el-row>
            <span style="font-weight: bold;font-size: 20px">Role:</span><span style="margin-left:14px;font-size: 18px">{{userStore.roles[0]}}</span>
          </el-row>
        </el-col>
      </el-row>
      <el-row class="user_info_card">
        <el-col :span="24">
          <div>
            <a-tabs v-model:activeKey="activeKey">
              <a-tab-pane v-for="(item,index) in tabsValue" :key="item.key" :tab="item.title"
                          class="user_info_tab_pane">
                <div v-if="index===1">
                  <CollectionLayout/>
                </div>
                <div v-if="index===2">
                  <!--<span style="color: red;font-size: 16px">[WordDictionary]模块正在开发中...</span>-->
                  <WordDictionaryLayout />
                </div>
                <!--<div v-else-if="index===3">-->
                <!--  <InterestView/>-->
                <!--</div>-->
                <!--<div v-else-if="index===4">-->
                <!--  [动态]模块正在开发中...-->
                <!--</div>-->
                <div v-else-if="index===0">
                  <UserInfoView />
                </div>
              </a-tab-pane>
            </a-tabs>
          </div>
        </el-col>
      </el-row>
    </a-layout-content>
    <!--PC端_END-->

    <!--iPad端_START-->
    <a-layout-content v-if="isTablet" class="user_info_content">
      <el-row class="user_info_header">
        <!--头像-->
        <el-col
            :span="5"
        >
          <a-avatar :size="100" :src="userStore.avatar" class="user_info_avatar"/>
        </el-col>
        <!--个人信息-->
        <el-col
            :span="16"
            style="padding-top: 3vh">
          <el-row style="display: flex;align-items: center;">
            <span style="font-weight: bold;font-size: 18px">UserName:</span><span style="margin-left:14px;font-size: 18px">{{userStore.name}}</span>
          </el-row>
          <el-row style="display: flex;align-items: center;">
            <span style="font-weight: bold;font-size: 18px">Role:</span><span style="margin-left:14px;font-size: 18px">{{userStore.roles[0]}}</span>
          </el-row>
        </el-col>
      </el-row>
      <el-row class="user_info_card">
        <el-col :span="24">
          <div>
            <a-tabs v-model:activeKey="activeKey">
              <a-tab-pane v-for="(item,index) in tabsValue" :key="item.key" :tab="item.title"
                          class="user_info_tab_pane">
                <div v-if="index===1">
                  <CollectionLayout/>
                </div>
                <div v-if="index===2">
                  <!--<span style="color: red;font-size: 16px">[WordDictionary]模块正在开发中...</span>-->
                  <WordDictionaryLayout />
                </div>
                <div v-else-if="index===0">
                  <UserInfoView />
                </div>
              </a-tab-pane>
            </a-tabs>
          </div>
        </el-col>
      </el-row>
    </a-layout-content>
    <!--iPad端_END-->

    <!--移动端_START-->
    <a-layout-content v-if="isMobile" class="user_info_content">
      <el-row class="user_info_header">
        <!--头像-->
        <el-col :span="6">
          <a-avatar :size="80" :src="userStore.avatar" class="user_info_avatar"/>
        </el-col>
        <!--个人信息-->
        <el-col :span="17" style="padding-top: 4vh">
          <el-row>
            <span style="font-weight: bold;font-size: 14px">UserName:</span><span style="margin-left:2px;font-size: 14px">{{userStore.name}}</span>
          </el-row>
          <el-row>
            <span style="font-weight: bold;font-size: 14px">Role:</span><span style="margin-left:2px;font-size: 14px">{{userStore.roles[0]}}</span>
          </el-row>
        </el-col>
      </el-row>
      <el-row class="user_info_card">
        <el-col :span="24">
          <div>
            <a-tabs v-model:activeKey="activeKey" @change="handleMobileTabChange">
              <a-tab-pane v-for="(item,index) in tabsValue" :key="item.key" :tab="item.title"
                          class="user_info_tab_pane">
                <div v-if="index===1">
                  <CollectionLayout/>
                </div>
                <div v-if="index===2">
                  <!--<span style="color: red;font-size: 16px">[WordDictionary]模块正在开发中...</span>-->
                  <WordDictionaryLayout ref="wordDictionaryLayouts" />
                </div>
                <!--<div v-else-if="index===3">-->
                <!--  <InterestView/>-->
                <!--</div>-->
                <!--<div v-else-if="index===4">-->
                <!--  [动态]模块正在开发中...-->
                <!--</div>-->
                <div v-else-if="index===0">
                  <UserInfoView />
                </div>
              </a-tab-pane>
            </a-tabs>
          </div>
        </el-col>
      </el-row>
    </a-layout-content>
    <!--移动端_END-->


  </a-layout>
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



import useUserStore from '@/store/modules/user'
import {getUserProfile} from "@/api/system/user";
import {ElMessageBox} from "element-plus";
import Header from "@/layout/student/Header.vue";
import {ref} from "vue";
import CollectionLayout from '@/views/student/collection/index.vue';
import WordDictionaryLayout from '@/views/student/wordDictionary/index.vue';
import InterestView from '@/views/student/interest/InterestView.vue';
import UserInfoView from '@/views/student/info/index.vue';

const wordDictionaryLayouts = ref([])
const activeKey = ref("1");
const selectedKeys = ref(['2']);
const activeTab = ref("userinfo");
const userStore = useUserStore()
const state = reactive({
  user: {},
  roleGroup: {},
  postGroup: {}
});
// 收藏tabs
const tabsValue = ref([
  {"key": "1", "title": "Person Info", "content": "个人信息"},
  {"key": "2", "title": "Article Collection", "content": "收藏文章"},
  {"key": "3", "title": "Word Collection", "content": "生词收藏"},
  // {"key": "4", "title": "Interest Pattern", "content": "兴趣类型"},
  // {"key": "5", "title": "Dynamic Space", "content": "动态空间"},
])
// 触发tabs
const tabClick = val => {
  console.log('触发tabs=>', val)
};

/** 移动端Tab切换 */
function handleMobileTabChange(activeKey) {
  const clickedIndex = tabsValue.value.findIndex(item => item.key === activeKey);
  if (clickedIndex === 2) {
    // 切换mobile端单词库,初始化
    nextTick(() => {
      if (wordDictionaryLayouts.value.length > 0) {
        const componentInstance = wordDictionaryLayouts.value[0]; // 获取第一个实例
        componentInstance.initIsMobileShowWordList();
      }
    });
  }
}


function logout() {
  ElMessageBox.confirm('确定注销并退出系统吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    userStore.logOut().then(() => {
      location.href = '/index';
    })
  }).catch(() => {
  });
}

function getUser() {
  getUserProfile().then(response => {
    state.user = response.data;
    state.roleGroup = response.roleGroup;
    state.postGroup = response.postGroup;
  });
};

getUser();
</script>
<style lang="scss" scoped>
.user_info_container {
  display: flex;
  flex-direction: column;
  height: 100vh;

  .user_info_content {
    //flex: 1;
    background-color: #EEEEF2;
    display: flex;
    flex-direction: column;
    max-height: 100%;
    //padding: 0 50px;
    //margin-top: 64px
  }
}

:where(.css-dev-only-do-not-override-16pw25h).ant-menu-dark {
  background-color: #FFFFFF;
  color: #000000;
}

.logo {
  display: flex;
  align-items: center; /* 垂直居中 */
  width: 15vw;
  height: 100%;
  padding: 2vh 0 2vh 2vw;
}

:deep(.ant-menu-title-content) {
  font-size: 1vw;
}

.user_info {
  width: 100%;
}

.user_info_header {
  background-color: #EDEDF1;
  height: 25vh;
  width: 100%;
  padding-top: 6vh;
  @media (max-width: 992px) {
    height: 14%;
    padding-top: 4vh;
  }

  @media (max-width: 768px) {
    height: 16%;
    padding-top: 2vh;
  }

  // 头像
  .user_info_avatar {
    margin-left: 10vw;
    @media (max-width: 992px) {
      margin-left: 4vw;
    }

    @media (max-width: 768px) {
      margin-left: 1vw;
    }
  }
}

.user_info_card {
  margin: 0 10vw;
  background-color: #FFFFFF;
  flex: 1;
  @media (max-width: 992px) {
    margin: 0 0.5vw;
  }

  @media (max-width: 768px) {
    margin: 0 0.5vw;
  }

}

.user_info_tab_pane {
  //overflow: auto; /* 添加滚动条以防止内容溢出 */
}
</style>

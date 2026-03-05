<template>
  <div class="app-container">
    <!-- 头部 -->
    <el-header :class="['app-header', { 'mobile-header': isMobile }]" height="auto">
      <el-row align="middle" class="header-content">
        <!-- PC端显示完整logo和导航 -->
        <template v-if="isDesktop">
          <el-col :span="2">
            <div class="logo">
              <img
                  src="@/assets/logo/EnglishTF_logo.svg"
                  style="height: 100%; width: 100%; cursor: pointer"
                  @click="onLogo"
              />
            </div>
          </el-col>
          <el-col :span="4">
            <a-menu
                :items="leftTabsValue"
                :style="{ lineHeight: '64px' }"
                :selectedKeys="leftSelectedKeys"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"
            />
          </el-col>
          <el-col :span="6">
            <a-menu
                :selectedKeys="selectedKeys"
                :style="{ lineHeight: '64px' }"
                :class="{
                  'menu-mobile': isMobile,
                  'menu-tablet': isTablet,
                  'menu-desktop': isDesktop
                }"
                mode="horizontal"
                theme="light">
              <a-menu-item v-for="(item,index) in tabsValue" :key="item.articleTypeId"  class="type-custom-menu-item" @click="onItem(item)">
                {{ item.articleTypeName }}
              </a-menu-item>
            </a-menu>
          </el-col>
          <el-col :span="5">
            <!--搜索框_START-->
            <div class="header_input">
              <div class="input-wrapper">
                <el-input
                    v-model="keyword"
                    @input="autoCompletion"
                    placeholder="Please Input"
                    clearable
                    style="width: 24vw">
                  <template #append>
                    <el-button :icon="Search" @click="onSearch"/>
                  </template>
                </el-input>
                <el-row v-if="showDig" class="autoCompletion-container">
                  <div
                      v-for="(item,index) in autoCompletionDataList"
                      :key="index"
                      class="autoCompletion-list"
                      @click="autoCompletionClick(item)"
                  >
                    <span>{{ item }}</span>
                  </div>
                </el-row>
              </div>
            </div>
            <!--搜索框_END-->
          </el-col>
          <el-col :span="7">
            <el-row style="height: 100%; width: 100%">
              <!--页眉_顶部栏_右侧_Class Task -->
              <el-col :span="20">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
                  <span>
             <el-badge is-dot>
                <img src="@/assets/images/student/icon/message.png" style="width: 25px;"/>
                <span style="font-size: 18px" @click="onMessage">Message</span>
             </el-badge>
          </span>
                  <span>
            <el-badge is-dot>
              <img src="@/assets/images/student/icon/code.png" style="width: 28px;margin-left: 1vw"/>
              <span style="font-size: 18px" @click="onCode">Join</span>
            </el-badge>
          </span>
                </div>
              </el-col>

              <!--页眉_顶部栏_右侧_用户头像 -->
              <el-col :span="4">
                <div
                    class="avatar-container"
                    style="display: flex; align-items: center; height: 100%; justify-content: flex-end;  padding-right: 2px;"
                >
                  <!-- 下拉菜单 -->
                  <el-dropdown
                      class="right-menu-item hover-effect"
                      trigger="click"
                      @command="handleCommand"
                  >
                    <div
                        class="avatar-wrapper"
                        style="display: flex; align-items: center; cursor: pointer;"
                    >
                      <img
                          class="user-avatar logo"
                          :src="userStore.avatar"
                          style="width: 45px; height: 45px; border-radius: 10px"
                      />
                      <el-icon style="margin-left: 2px">
                        <caret-bottom />
                      </el-icon>
                    </div>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <router-link to="/student/profile">
                          <el-dropdown-item>个人中心</el-dropdown-item>
                        </router-link>
                        <el-dropdown-item command="logout" divided>
                          <span>退出登录</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-col>
            </el-row>
          </el-col>
        </template>

        <!-- 平板端显示适配的logo和导航 -->
        <template v-else-if="isTablet">
          <el-col :span="3">
            <div class="logo">
              <img
                  src="@/assets/logo/EnglishTF_logo.svg"
                  style="height: 100%; width: 100%; cursor: pointer"
                  @click="onLogo"
              />
            </div>
          </el-col>
          <el-col :span="4">
            <a-menu
                :items="leftIpadValue"
                :style="{ lineHeight: '64px' }"
                :selectedKeys="leftSelectedKeys"
                :class="{
                  'menu-mobile': isMobile,
                  'menu-tablet': isTablet,
                  'menu-desktop': isDesktop
                }"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"
            />
          </el-col>
          <el-col :span="5">
            <a-menu
                :selectedKeys="selectedKeys"
                :style="{ lineHeight: '64px' }"
                :class="{
                  'menu-mobile': isMobile,
                  'menu-tablet': isTablet,
                  'menu-desktop': isDesktop
                }"
                mode="horizontal"
                theme="light">
              <a-menu-item v-for="(item,index) in tabsValue" :key="item.articleTypeId"  class="type-custom-menu-item" @click="onItem(item)">
                {{ item.articleTypeName }}
              </a-menu-item>
            </a-menu>
          </el-col>
          <el-col :span="5">
            <!--搜索框_START-->
            <div class="header_input">
              <div class="input-wrapper">
                <el-input
                    v-model="keyword"
                    @input="autoCompletion"
                    placeholder="Please Input"
                    clearable
                    style="width: 24vw">
                  <template #append>
                    <el-button :icon="Search" @click="onSearch"/>
                  </template>
                </el-input>
                <el-row v-if="showDig" class="autoCompletion-container">
                  <div
                      v-for="(item,index) in autoCompletionDataList"
                      :key="index"
                      class="autoCompletion-list"
                      @click="autoCompletionClick(item)"
                  >
                    <span>{{ item }}</span>
                  </div>
                </el-row>
              </div>
            </div>
            <!--搜索框_END-->
          </el-col>
          <el-col :span="7">
            <el-row style="height: 100%; width: 100%">
              <!--页眉_顶部栏_右侧_Class Task -->
              <el-col :span="20">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
                  <span
                      style="display: flex; align-items: center; cursor: pointer"
                      @click="onMessage"
                  >
                    <el-badge is-dot>
                      <span style="font-size: 16px; ">Message</span>
                    </el-badge>
                  </span>

                  <span
                      style="display: flex; align-items: center; cursor: pointer"
                      @click="onCode"
                  >
                    <el-badge is-dot>
                      <span style="font-size: 16px; margin-left: 0.5vw">Join</span>
                    </el-badge>
                  </span>

                  <span
                      style="display: flex; align-items: center; cursor: pointer; font-size: 16px;margin-left: 0.5vw;margin-right: 0.5vw"
                      @click="onAboutUs"
                  >
                    About us
                  </span>
                </div>
              </el-col>

              <!--页眉_顶部栏_右侧_用户头像 -->
              <el-col :span="4">
                <div
                    class="avatar-container"
                    style="display: flex; align-items: center; height: 100%; justify-content: flex-end;  padding-right: 2px;"
                >
                  <!-- 下拉菜单 -->
                  <el-dropdown
                      class="right-menu-item hover-effect"
                      trigger="click"
                      @command="handleCommand"
                  >
                    <div
                        class="avatar-wrapper"
                        style="display: flex; align-items: center; cursor: pointer;"
                    >
                      <img
                          class="user-avatar logo"
                          :src="userStore.avatar"
                          style="width: 30px; height: 30px; border-radius: 50%"
                      />
                      <el-icon style="margin-left: 2px">
                        <caret-bottom />
                      </el-icon>
                    </div>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <router-link to="/student/profile">
                          <el-dropdown-item>个人中心</el-dropdown-item>
                        </router-link>
                        <el-dropdown-item command="logout" divided>
                          <span>退出登录</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-col>
            </el-row>
          </el-col>
        </template>

        <!-- 移动端显示简化版 -->
        <template v-else>
          <el-col :span="4">
            <div class="mobile-logo">
              <img
                  src="@/assets/logo/EnglishTF_logo.svg"
                  style="height: 100%; width: 100%; cursor: pointer"
                  @click="onLogo"
              />
            </div>
          </el-col>
          <el-col :span="6">
            <a-menu
                :items="mobileTabsValue"
                :selectedKeys="leftMobileSelectedKeys"
                :class="{
                  'menu-mobile': isMobile,
                  'menu-tablet': isTablet,
                  'menu-desktop': isDesktop
                }"
                mode="horizontal"
                theme="light"
                @click="onMobileLeftItem"
            >
              <template #itemRender="{ item }">
                <span style="display: flex; align-items: center;">
                  <span>{{ item.label }}</span>
                </span>
              </template>
            </a-menu>
          </el-col>
          <el-col :span="10">
            <!--搜索框_START-->
            <div class="header_input">
              <div class="input-wrapper">
                <el-input
                    v-model="keyword"
                    @input="autoCompletion"
                    placeholder="Please Input"
                    size="small"
                    clearable
                    :style="{
                      width: '41vw',
                    }">
                  <template #append>
                    <el-button
                        @click="onSearch"
                        :style="{
                          padding: '0',
                          margin: '0',
                          width: '5vw'
                        }">
                      <el-icon :size="10"><Search /></el-icon>
                    </el-button>
                  </template>
                </el-input>
                <el-row v-if="showDig" class="autoCompletion-container">
                  <div
                      v-for="(item,index) in autoCompletionDataList"
                      :key="index"
                      class="autoCompletion-list"
                      @click="autoCompletionClick(item)"
                  >
                    <span>{{ item }}</span>
                  </div>
                </el-row>
              </div>
            </div>
            <!--搜索框_END-->
          </el-col>
          <!--页眉_顶部栏_右侧_用户头像 -->
          <el-col :span="4">
            <el-dropdown
                class="right-menu-item hover-effect"
                trigger="click"
                @command="handleCommand"
            >
              <div
                  class="avatar-wrapper"
                  style="display: flex; align-items: center; cursor: pointer;"
              >
                <img
                    class="mobile-user-avatar mobile-logo"
                    :src="userStore.avatar"
                    style="width: 32px; height: 32px; border-radius: 50%"
                />
                <el-icon style="margin-left: 6px">
                  <caret-bottom />
                </el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <router-link to="/student/profile">
                    <el-dropdown-item>个人中心</el-dropdown-item>
                  </router-link>
                  <el-dropdown-item command="logout" divided>
                    <span>退出登录</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </el-col>
        </template>
      </el-row>
    </el-header>

    <!-- 消息-START -->
    <MessageInfo ref="messageInfo"/>
    <!-- 消息-END -->

    <!-- Code-START -->
    <CodeInfo ref="codeInfo"/>
    <!-- Code-END -->

  </div>
</template>

<script setup>
import {useBreakpoints} from '@vueuse/core'

const leftIpadValue = ref([
  {
    key: 'home',
    label: 'Home',
    title: 'Home',
  },
  {
    key: 'myTasks',
    label: 'My Tasks',
    title: 'My Tasks',
  }
])
const mobileTabsValue = ref([
  {
    key: 'home',
    label: 'Home',
    title: 'Home',
    isArticleType: false
  },
  {
    key: 'myTasks',
    label: 'My Tasks',
    title: 'My Tasks',
    isArticleType: false
  },
  {
    key: 'message',
    label: 'Message',
    title: 'Message',
    isArticleType: false
  },
  {
    key: 'join',
    label: 'Join',
    title: 'Join',
    isArticleType: false
  },
  // {
  //   key: 'about',
  //   label: 'About us',
  //   title: 'About us',
  //   isArticleType: false
  // }
])
// 响应式断点检测
const breakpoints = useBreakpoints({
  mobile: 768,    // < 768px 视为移动端
  tablet: 992,   // 768-992 视为平板
  desktop: 1200   // > 992 视为PC
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px



import useUserStore from '@/store/modules/user';
import {getUserProfile} from "@/api/system/user";
import {Search} from '@element-plus/icons-vue';
import {ElMessage, ElMessageBox} from "element-plus";
import {onMounted, ref, watch} from "vue";
import {listArticleType} from "@/api/article/articleType.js";
import {useRouter} from 'vue-router'
import useArticleTypeStore from '@/store/modules/articleInfoType.js';
import {storeToRefs} from "pinia";
import MessageInfo from '@/layout/components/messageInfo/index.vue';
import CodeInfo from "@/layout/components/codeInfo/index.vue";
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";
import {getAutoCompletionDataList} from "../../api/es/articleSearchController.js";

const isOpenDialog = ref(false);
const autoCompletionDataList = ref([])
const messageInfo = ref();
const codeInfo = ref();
const articleTypeStore = useArticleTypeStore();
const {articleType} = storeToRefs(articleTypeStore);
const router = useRouter()
const userStore = useUserStore()
const leftTabsValue = ref([
  {
    key: 'home',
    icon: () => h(HomeOutlined),
    label: 'Home',
    title: 'Home',
  },
  {
    key: 'myTasks',
    icon: () => h(AppstoreOutlined),
    label: 'My Tasks',
    title: 'My Tasks',
  }
])
const leftSelectedKeys =ref([''])
const leftMobileSelectedKeys =ref([''])
const selectedKeys = ref(['History']);
const activeTab = ref("userinfo");
const state = reactive({
  user: {},
  roleGroup: {},
  postGroup: {}
});
// 菜单数据
const tabsValue = ref([])
const emit = defineEmits(['handleSearchArticleInfoList','handleGetArticleListByTypeId'])
const showDig = ref(false)
const keyword = ref('')


watch(
    [
      () => articleTypeStore.articleType.keyWord,
      () => articleTypeStore.articleType.articleTypeId
    ],
    ([newKeyWord, newArticleTypeId], [oldKeyWord, oldArticleTypeId]) => {
      if (!newKeyWord) {
        keyword.value = ''
      }
      if (newArticleTypeId && (newArticleTypeId !== oldArticleTypeId)) {
        emit('handleGetArticleListByTypeId', newArticleTypeId)
      }
    }
)

// pc_点击菜单项
function onLeftItem({key}) {
  articleTypeStore.cleanKeyWord()
  leftSelectedKeys.value = [key];

  switch (key) {
      // 首页
    case 'home': {
      onLogo()
      break;
    }
      // 我的任务
    case 'myTasks': {
      router.push({path: "/student/myTask"});
      break;
    }
  }
}

// 移动端_点击菜单项
function onMobileLeftItem({ key, item }) {
  articleTypeStore.cleanKeyWord()
  leftMobileSelectedKeys.value = [key];

  if (!item.isArticleType) {
    switch (key) {
        // 首页
      case 'home': {
        onLogo()
        break;
      }
        // 我的任务
      case 'myTasks': {
        router.push({path: "/student/myTask"});
        break;
      }
        // 消息
      case 'message': {
        onMessage()
        break;
      }
        // 加入
      case 'join': {
        onCode()
        break;
      }
        // 关于我们
      // case 'about': {
      //   onAboutUs()
      //   break;
      // }
    }
  } else {
    // 文章类型
    const articleTypeItem = {
      articleTypeId: key,
      articleTypeName: item.isArticleType
    }
    onItem(articleTypeItem)
  }

}

//获取文字类型列表
function getTextTypeList(req) {
  listArticleType(req).then(res => {
    if (res.code === 200) {
      tabsValue.value = res.rows
      tabsValue.value.forEach(item => {
        const newMobileTab = {
          key: item.articleTypeId,
          label: item.articleTypeName,
          title: item.articleTypeName,
          isArticleType: true
        }
        mobileTabsValue.value.push(newMobileTab)
      })
      //
    }
  })
}

// 点击菜单项
function onItem(item) {
  articleTypeStore.cleanKeyWord()
  articleTypeStore.setArticleType(item.articleTypeId, item.articleTypeName)
  router.push('/student/typeJumpView')
  // console.log('item.articleTypeId', item.articleTypeId)
  selectedKeys.value = [item.articleTypeId]
  // console.log(item.articleTypeId)
  // console.log(item.articleTypeName)
}

function onLogo() {
  router.push("/student");
}

/** 点击About us */
function onAboutUs() {
  isOpenDialog.value = true;
}

function getUser() {
  getUserProfile().then(response => {
    state.user = response.data;
    state.roleGroup = response.roleGroup;
    state.postGroup = response.postGroup;
  });
};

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

function handleCommand(command) {
  switch (command) {
    case "logout":
      logout();
      break;
    default:
      break;
  }
}

/** 自动补全函数 */
const autoCompletion = () => {
  if (keyword.value === '') {
    showDig.value = false
    return
  }
  getAutoCompletionDataList(keyword.value).then(res => {
    showDig.value = true
    autoCompletionDataList.value = res
  })
}
// 自动补全项点击事件
const autoCompletionClick = (item) => {
  keyword.value = item
  showDig.value = false
  onSearch() // 点击建议项后自动搜索
}

/** 点击search */
function onSearch() {
  if (keyword.value) {
    emit('handleSearchArticleInfoList', keyword.value)
  }
}
/** 点击消息 */
function onMessage() {
  messageInfo.value.reset("Message", "正确", true);
}
/** 点击任务 */
// function onTask() {
//   ElMessage.warning("Task module 正在开发中~")
// }
/** 点击code */
function onCode() {
  codeInfo.value.reset("Code", "正确", true);
}
getUser();
onMounted(() => {
  keyword.value = articleType.value.keyWord
  getTextTypeList(null);
})
</script>

<style lang='scss' scoped>
/* 基础样式 */
.app-container {
  padding: 0;
  height: 50px;
  display: flex;
  flex-direction: column;

  /* 覆盖 Element Plus 默认样式 */
  .el-header {
    padding: 0 !important;
    flex-shrink: 0; /* 防止头部被压缩 */
  }

  .el-main {
    padding: 0 !important;
    overflow-y: auto; /* 主体滚动 */
    margin-top: 60px; // 与 header 高度一致，防止被遮挡

    @media (max-width: 768px) {
      margin-top: 50px;
    }
  }
}

/* 头部通用样式 */
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: white;
  //color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  .header-content {
    //padding: 0 20px;
    //height: 50px;
    height: 64px;
    //max-width: 1200px;
  }
}

/* PC端头部 */
.logo {
  padding: 5px;
  width: 80px;
  height: 50px;
}

/* 移动端logo */
.mobile-logo {
  width: 50px;
  height: 30px;
}

/* 移动端头部 */
.mobile-header {
  height: 50px;

  .header-content {
    height: 50px;
    padding: 0;
  }
}

/* 头部菜单样式 */
.header_menu {
  // PC端菜单样式
  font-size: 18px;

  @media (max-width: 992px) {
    font-size: 16px;
  }

  @media (max-width: 768px) {
    font-size: 14px;
  }
}

/* 头部menu_item */
:deep(.ant-menu-title-content) {
  font-size: 18px !important;

  @media (max-width: 992px) {
    font-size: 16px !important;
  }

  @media (max-width: 768px) {
    font-size: 14px !important;
  }
}



/* 移动端头部menu_item */
:deep(.ant-menu-item) {

  @media (max-width: 992px) {
    padding: 0 0.5vw !important;
    margin: 0 0.6vw !important;
    line-height: 60px !important; /* 平板端头部高度 */
  }
  @media (max-width: 768px) {
    padding: 0 0.5vw !important;
    margin: 0 0.6vw  !important;
    line-height: 50px !important; /* 移动端头部高度 */
  }

  span {

    @media (max-width: 992px) {
      font-size: 16px !important;
      white-space: nowrap !important;
    }
    @media (max-width: 768px) {
      font-size: 14px !important;
      white-space: nowrap !important;
    }
  }
}
:deep(.el-input-group__append, .el-input-group__prepend) {
  @media (max-width: 768px) {
    padding: 0 !important;
  }

}
/* PC端搜索 */
.header_input {
  display: flex; /* 启用 Flexbox 布局 */
  align-items: center; /* 让子元素在垂直方向上居中对齐 */
  height: 100%;
}
/* PC端搜索 */
.input-wrapper {
  position: relative; /* 为绝对定位的子元素提供定位上下文 */
  width: 340px;
}

/* PC端自动补全 */
.autoCompletion-container {
  position: absolute; /* 绝对定位，脱离文档流 */
  top: 100%; /* 定位到父容器底部 */
  left: 0;
  right: 0;
  margin: -1px 0 0 0; /* 负边距让上边框与输入框下边框重合 */
  width: 100%;
  background: white;
  border: 1px solid #dcdfe6;
  z-index: 999;

  .autoCompletion-list {
    padding: 5px;
  }

  .autoCompletion-list span {
    font-size: 14px;
    font-weight: normal;
    color: #999999;
  }

  .autoCompletion-list:hover {
    cursor: pointer;
    background: #e8e7e7;
    //background: rgb(255, 223, 198);
  }
}

/* 移动端右侧菜单样式 */
.right_header_menu {
  background: transparent !important;
  border: none !important;

  @media (max-width: 768px) {
    /* 移动端菜单项紧凑间距 */
    :deep(.ant-menu-horizontal),
    :deep(.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu-horizontal .ant-menu-submenu),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-submenu) {
      padding-inline: 2px !important;
      padding-left: 1px !important;
      padding-right: 1px !important;
    }

    :deep(.ant-menu-item) {
      //color: white !important;
      font-size: 10px !important; /* 移动端更小字体 */
      padding: 0 4px !important;
      margin: 0 2px !important;
      line-height: 50px !important; /* 移动端头部高度 */

      span {
        font-size: 10px !important;
        white-space: nowrap !important;
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.1) !important;
      }
    }

    /* 第一个菜单项去掉左边距，最后一个去掉右边距 */
    :deep(.ant-menu-item:first-child) {
      margin-left: 0 !important;
    }

    :deep(.ant-menu-item:last-child) {
      margin-right: 0 !important;
    }

    /* 徽章样式优化 */
    :deep(.el-badge) {
      .el-badge__content {
        font-size: 8px !important;
        padding: 0 4px !important;
        height: 12px !important;
        line-height: 12px !important;
      }
    }
  }

  /* PC端样式 */
  @media (min-width: 769px) {
    :deep(.ant-menu-item) {
      color: white !important;
      font-size: 14px !important;
      padding: 0 12px !important;
      line-height: 60px !important;

      &:hover {
        background-color: rgba(255, 255, 255, 0.1) !important;
      }
    }
  }
}

.mobile_header_menu {
  // 移动端菜单基础样式

  @media (max-width: 992px) {
    font-size: 20px;
    display: flex;
    gap: 12px; /* 菜单项之间留出 12px 间距 */
  }

  @media (max-width: 768px) {
    font-size: 12px; /* 移动端可以稍微小一点 */
    display: flex;
    gap: 0px; /* 移动端间距可以小一点 */

    /* 更强力地覆盖 Ant Design 菜单项样式 */
    :deep(.ant-menu-horizontal),
    :deep(.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu-horizontal .ant-menu-submenu),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-submenu) {
      padding-inline: 2px !important;
      padding-left: 2px !important;
      padding-right: 2px !important;
    }

    /* 强制覆盖菜单项内部所有间距 */
    :deep(.ant-menu-item),
    :deep(.ant-menu-submenu) {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 2px !important;
      margin: 0 !important;

      /* 图标样式 */
      .anticon,
      .ant-menu-item-icon,
      > span:first-child {
        margin-right: 1px !important;
        margin-inline-end: 1px !important;
        margin-left: 0 !important;
        margin-inline-start: 0 !important;
        font-size: 14px !important;
      }

      /* 文本样式 */
      > span:last-child,
      .ant-menu-title-content {
        font-size: 12px !important;
        white-space: nowrap !important;
        margin: 0 !important;
        margin-left: 1px !important;
        margin-inline-start: 1px !important;
      }

      /* 直接子元素间距控制 */
      > * + * {
        margin-left: 1px !important;
        margin-inline-start: 1px !important;
      }
    }

    /* 针对具体的CSS类名进行覆盖 */
    :deep([class*="ant-menu"]) {
      .anticon + span,
      .ant-menu-item-icon + .ant-menu-title-content,
      span + span {
        margin-left: 1px !important;
        margin-inline-start: 1px !important;
      }
    }
  }
}

/* 移动端菜单动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
  max-height: 200px;
  overflow: hidden;
}

.slide-down-enter-from,
.slide-down-leave-to {
  max-height: 0;
  opacity: 0;
}

</style>

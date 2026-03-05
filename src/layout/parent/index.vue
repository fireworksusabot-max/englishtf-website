<!--【教师】我的空间的布局-->
<template>
  <div class="app-container">
    <!-- 页眉-START -->
    <el-header :class="['app-header', { 'mobile-header': isMobile }]" height="auto">
      <el-row align="middle" class="header-content">
        <!-- PC端显示完整logo和导航_START -->
        <!-- PC端显示完整logo和导航_END -->
        <template v-if="isDesktop">
          <el-col :span="2">
            <div class="logo">
              <img
                  src="@/assets/logo/EnglishTF_logo.svg"
                  @click="onLogo"
                  style="height: 100%; width: 100%; cursor: pointer"/>
            </div>
          </el-col>
          <el-col :span="12">
            <a-menu
                :items="leftTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="header_menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"
            />
          </el-col>
          <el-col :span="10">
            <el-row style="height: 100%; width: 100%">
              <!--菜单类别-START-->
              <el-col :span="21">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
                  <!--Message_START-->
                  <span
                      style="display: flex; align-items: center; margin-right: 16px; cursor: pointer"
                      @click="onMessage"
                  >
                    <el-badge is-dot>
                      <img src="@/assets/images/student/icon/message.png" style="width: 25px" />
                      <span style="font-size: 18px; margin-left: 8px">Message</span>
                    </el-badge>
                  </span>
                  <!--Message_END-->
                  <!--AboutUs-START-->
                  <span
                      style="display: flex; align-items: center; cursor: pointer; font-size: 18px"
                      @click="onAboutUs"
                  >
                    <img
                        src="@/assets/images/student/icon/about_us.png"
                        style="width: 25px; margin-right: 8px"
                    />
                    About us
                  </span>
                  <!--AboutUs-END-->

                </div>
              </el-col>
              <!--菜单类别-END-->

              <!--用户头像_START-->
              <el-col :span="3">
                <div
                    class="avatar-container"
                    style="display: flex; align-items: center; height: 100%; justify-content: flex-end; padding-right: 10px;"
                >
                  <el-dropdown
                      class="right-menu-item hover-effect"
                      trigger="click"
                      @command="handleCommand">
                    <div
                        class="avatar-wrapper"
                        style="display: flex; align-items: center; cursor: pointer;"
                        >
                      <img
                          class="user-avatar logo"
                          :src="userStore.avatar"
                          style="width: 50px; height: 50px;"
                      />
                      <el-icon>
                        <caret-bottom/>
                      </el-icon>
                    </div>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item command="logout" divided>
                          <span>退出登录</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-col>
              <!--用户头像_END-->
            </el-row>
          </el-col>
        </template>

        <!-- 平板端显示适配的logo和导航_START -->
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
          <el-col :span="10">
            <a-menu
                :items="leftTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="header_menu tablet-menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"
            />
          </el-col>
          <el-col :span="11">
            <el-row style="height: 100%; width: 100%">
              <!--页眉_顶部栏_右侧_Class Task_START -->
              <el-col :span="20">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
                  <span
                      style="display: flex; align-items: center; margin-right: 12px; cursor: pointer"
                      @click="onMessage"
                  >
                    <el-badge is-dot>
                      <img src="@/assets/images/student/icon/message.png" style="width: 22px" />
                      <span style="font-size: 16px; margin-left: 6px">Message</span>
                    </el-badge>
                  </span>
                  <span
                      style="display: flex; align-items: center; cursor: pointer; font-size: 16px"
                      @click="onAboutUs"
                  >
                    <img
                        src="@/assets/images/student/icon/about_us.png"
                        style="width: 22px; margin-right: 6px"
                    />
                    About us
                  </span>
                </div>
              </el-col>
              <!--页眉_顶部栏_右侧_Class Task_END -->
              <!--页眉_顶部栏_右侧_用户头像_START -->
              <el-col :span="4">
                <div
                    class="avatar-container"
                    style="display: flex; align-items: center; height: 100%; justify-content: flex-end; padding-right: 10px;"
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
                      <el-icon style="margin-left: 6px">
                        <caret-bottom />
                      </el-icon>
                    </div>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item command="logout" divided>
                          <span>退出登录</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-col>
              <!--页眉_顶部栏_右侧_用户头像_END -->
            </el-row>
          </el-col>
        </template>
        <!-- 平板端显示适配的logo和导航_END -->

        <!-- 移动端显示简化版_START -->
        <template v-else>
          <el-col :span="2">
            <div style="width: 256px">
              <span>
                <MenuUnfoldOutlined v-if="isMobileShowCollapsed" @click="isMobileShowCollapsed=false"/>
                <MenuFoldOutlined v-else @click="isMobileShowCollapsed=true" />
              </span>
              <el-drawer
                  size="60%"
                  v-model="isMobileShowCollapsed"
                  :direction="'ltr'"
                  :show-close="false"
              >
                <template #default>
                  <span class="sider-collapsed-button" @click="isMobileShowCollapsed=false"><el-icon><ArrowLeft /></el-icon></span>
                  <!--
                    :items="mobileTabsValue"
                    :selectedKeys="leftMobileSelectedKeys"
                  -->
                  <a-menu
                      style="position: relative"
                      :selectedKeys="leftMobileSelectedMenuKeys"
                      mode="inline"
                      theme="light"
                  >
                    <a-menu-item key="home" @click="onActiveMobileHomeItem">
                      <span style="font-size: 16px">Home</span>
                    </a-menu-item>
                    <a-sub-menu>
                      <template #title><span style="font-size: 16px">My Space</span></template>
                      <a-menu-item v-for="(mySpaceItem, index) in mobileMenusMySpaceValue"
                                   :key="mySpaceItem.menuTypeId" @click="onActiveMobileMySpaceItem(mySpaceItem)">
                        <span style="font-size: 16px">{{ mySpaceItem.menuTypeName }}</span>
                      </a-menu-item>
                      <a-sub-menu>
                        <!--<template #title><span style="font-size: 16px">班级任务</span></template>-->
                        <template #title><span style="font-size: 16px">学习小组任务</span></template>
                        <a-menu-item
                            v-for="(classInfoItem,classInfoIndex) in classInfoList"
                            :key= "CLASS_TASK_PATH + classInfoItem.classId.toString()"
                            :index= "CLASS_TASK_PATH + classInfoItem.classId.toString()"
                            @click="onActiveTaskClassMenuItem(classInfoItem)">
                          <span style="font-size: 16px">{{ classInfoItem.className }}</span>
                        </a-menu-item>
                      </a-sub-menu>
                    </a-sub-menu>


                  </a-menu>
                </template>
              </el-drawer>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="mobile-logo">
              <img
                  src="@/assets/logo/EnglishTF_logo.svg"
                  style="height: 100%; width: 100%; cursor: pointer"
                  @click="onLogo"
              />
            </div>
          </el-col>
          <el-col :span="12">
            <a-menu
                :items="mobileTabsValue"
                :selectedKeys="leftMobileSelectedTabKeys"
                :class="{
                  'menu-mobile': isMobile,
                  'menu-tablet': isTablet,
                  'menu-desktop': isDesktop
                }"
                mode="horizontal"
                theme="light"
                @click="onMobileTabsItem"
            >
              <template #itemRender="{ item }">
                 <span style="display: flex; align-items: center;">
                  <span>{{ item.label }}</span>
                </span>
              </template>
            </a-menu>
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
                  <el-dropdown-item command="logout" divided>
                    <span>退出登录</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </el-col>
        </template>
        <!-- 移动端显示简化版_END -->

      </el-row>
    </el-header>
    <!-- 页眉-END -->

    <!-- 正文-START-->
    <el-main  class="app-main">
      <router-view/>
      <!-- 消息-START -->
      <MessageInfo ref="messageInfo"/>
      <!-- 消息-END -->
    </el-main>
    <!-- 正文-END-->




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




import useUserStore from '@/store/modules/user';
import {getUserProfile} from "@/api/system/user";
import {ElMessageBox} from "element-plus";
import {ref} from "vue";
import {useRoute, useRouter} from 'vue-router'
import {HomeOutlined, AppstoreOutlined, MenuUnfoldOutlined, MenuFoldOutlined} from "@ant-design/icons-vue";
import MessageInfo from '@/layout/components/messageInfo/index.vue';
import useArticleTypeStore from "../../store/modules/articleInfoType.js";
import {getClassInfoListByUserId} from "../../api/teacher/classManage/classInfoController.js";

const classInfoList = ref([]);
const CLASS_TASK_PATH = "/teacher/mySpace/classTask/";
const isMobileShowCollapsed = ref(false)
const messageInfo = ref();
const router = useRouter()
const route = useRoute()
const userStore = useUserStore();
const selectedKeys = ref(['']);
const state = reactive({
  user: {},
  roleGroup: {},
  postGroup: {}
});
// 菜单数据
const tabsValue = ref([
  {
    key: '0',
    icon: () => h(HomeOutlined),
    label: 'Home',
    title: 'Home',
  },
  {
    key: '1',
    icon: () => h(AppstoreOutlined),
    label: 'My Space',
    title: 'My Space',
  }
])
const leftSelectedKeys = ref(['0'])
const leftTabsValue = ref([
  {
    key: '0',
    icon: () => h(HomeOutlined),
    label: 'Home',
    title: 'Home',
  },
  {
    key: '1',
    icon: () => h(AppstoreOutlined),
    label: 'My Space',
    title: 'My Space',
  }
])

const mobileMenusMySpaceValue = ref([
  {
    menuTypeId: '1_0',
    menuTypeName: "班组管理",
    menuTypePath: "/teacher/mySpace/classGroupManage",
  },
  {
    menuTypeId: '1_1',
    menuTypeName: "我的收藏",
    menuTypePath: "/teacher/mySpace/myCollect"
  },
  {
    menuTypeId: '1_2',
    menuTypeName: "任务草稿",
    menuTypePath: "/teacher/mySpace/taskDraftManage"
  },
]);
const mobileTabsValue = ref([
  {
    key: 'message',
    label: 'Message',
    title: 'Message',
    hasBadge: true
  },
  {
    key: 'about',
    label: 'About us',
    title: 'About us',
    hasBadge: false
  }
])

const leftMobileSelectedTabKeys =ref([''])
const leftMobileSelectedMenuKeys =ref(['home'])
const articleTypeStore = useArticleTypeStore();



const routeKeyMap = {
  '/teacher': ['0'],
  '/teacher/mySpace': ['1'],
  '/teacher/aboutUs': ['2'],

};

watch(
    () => route.path,
    (newPath) => {
      // 精确匹配 '/teacher'
      if (newPath === '/teacher') {
        leftSelectedKeys.value = routeKeyMap['/teacher'];
        return;
      }

      // 匹配 '/teacher/mySpace' 开头的路径
      if (newPath.startsWith('/teacher/mySpace')) {
        leftSelectedKeys.value = routeKeyMap['/teacher/mySpace'];
        return;
      }
      leftSelectedKeys.value = []
    },
    { immediate: true }
);

/** 获取个人班级列表 */
function getClassList() {
  getClassInfoListByUserId().then(res => {
    classInfoList.value = res.data
  })
}

/** 移动端_点击Home的Menu */
function onActiveMobileHomeItem() {
  leftMobileSelectedMenuKeys.value = ['home']
  onLogo()
}
/** 移动端_点击具体的menuItem */
function onActiveMobileMySpaceItem(menuItem) {
  const activeItem = mobileMenusMySpaceValue.value.find(item => item.menuTypePath === menuItem.menuTypePath); // 找到对应的菜单项
  // 活动菜单项
  if (activeItem) {
    leftMobileSelectedMenuKeys.value = [menuItem.menuTypeId];  // 更新激活的菜单项路径
    router.push(menuItem.menuTypePath)
    // // 替换最后一个对象
    // teacherSpaceMenuStore.replaceMenuTitleLastItem(activeItem);
  }
}

/** 移动端_点击具体班级任务的menuItem */
function onActiveTaskClassMenuItem(item) {
  const activeMenu = ref('')
  if (item) {
    activeMenu.value = CLASS_TASK_PATH + item.classId.toString()
    leftMobileSelectedMenuKeys.value = [activeMenu.value];
  } else {
    const defaultItem = classInfoList.value[0];
    activeMenu.value = CLASS_TASK_PATH + defaultItem.classId.toString()
    leftMobileSelectedMenuKeys.value = [activeMenu.value];
  }
  router.push(activeMenu.value)
  // const activeItem = ref({
  //   menuTypeId: item? item.classId: classInfoList.value[0].classId,
  //   menuTypeName: item? ("班级任务 / "+item.className) : ("班级任务 / "+classInfoList.value[0].className),
  //   menuTypePath: activeMenu.value,
  // })
  // teacherSpaceMenuStore.replaceMenuTitleLastItem(activeItem.value);
}

// 点击菜单项
function onLeftItem({key}) {
  leftSelectedKeys.value = [key];

  switch (key) {
      // 首页
    case '0': {
      onLogo()
      break;
    }
      // 我的空间
    case '1': {
      router.push({path: "/teacher/mySpace/classGroupManage"});
      break;
    }
  }
}


/** 移动端_点击tab项 */
function onMobileTabsItem({ key, item }) {
  articleTypeStore.cleanKeyWord()
  leftMobileSelectedTabKeys.value = [key]; // tabs
  leftMobileSelectedMenuKeys.value = ['']; // menu
  if (!item.isArticleType) {
    switch (key) {
        // 消息
      case 'message': {
        onMessage()
        break;
      }
        // 关于我们
      case 'about': {
        onAboutUs()
        break;
      }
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


/** 点击消息 */
function onMessage() {
  messageInfo.value.reset("Message", "正确", true);
}

/** About us */
function onAboutUs() {
  selectedKeys.value = []
  router.push('/teacher/aboutUs')
}

// 点击菜单项
function onItem({key}) {
  selectedKeys.value = [key];

  switch (key) {
      // 首页
    case '0': {
      router.replace({path: "/teacher/"});
      break;
    }
      // 我的空间
    case '1': {
      router.replace({path: "/teacher/mySpace"});
      break;
    }
  }
}

function onLogo() {
  router.replace("/teacher");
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

getUser();

// 监听路由变化，动态设置菜单选中状态
watch(() => route.path, (newPath) => {
  updateMenuSelection(newPath);
}, { immediate: true });

// 根据路由路径更新菜单选中状态
function updateMenuSelection(path) {
  if (path === '/teacher/' || path === '/teacher') {
    selectedKeys.value = ['0']; // Home
  } else if (path.startsWith('/teacher/mySpace')) {
    selectedKeys.value = ['1']; // My Space
  } else if (path === '/teacher/aboutUs') {
    selectedKeys.value = []; // About Us
  }
}
onMounted(() => {
  // todo: 重置为首页跳转
  // router.push("/teacher/");
  // selectedKeys.value.push('0')
  // router.push("/teacher/");
  // 只有当前路径正好是 /teacher 时才重定向到首页
  // 如果是其他子路由（如 /teacher/mySpace/classGroupManage），则不进行重定向
  // if (route.path === '/teacher' || route.path === '/teacher/') {
  //   selectedKeys.value.push('0')
  //   router.push("/teacher/");
  // } else {
  //   // 根据当前路由设置正确的菜单选中状态
  //   setMenuStateBasedOnCurrentRoute();
  // }
  getClassList()
  // 根据当前路由设置菜单状态
  updateMenuSelection(route.path);

  // 如果用户直接访问 /teacher（没有尾部斜杠），则重定向到 /teacher/
  if (route.path === '/teacher') {
    router.replace('/teacher/');
  }
})
</script>
<style lang="scss" scoped>
/* 基础样式 */
.app-container {
  padding: 0;
  height: 100vh;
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
    margin-top: 50px; // 与 header 高度一致，防止被遮挡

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
  //background: #409EFF;
  //color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  .header-content {
    //padding: 0 20px;
    height: 50px;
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

/* 主体内容 */
.app-main {
  flex: 1;
  width: 100vw;
  background: #f5f7fa;
  margin: 0 auto;
  padding: 20px;
  overflow-y: auto;

  /* 隐藏滚动条 */
  &::-webkit-scrollbar {
    display: none;
  }

  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE 11+ */

  @media (max-width: 992px) {
    padding: 15px;
  }

  @media (max-width: 768px) {
    padding: 10px;
  }
}

/* 移动端菜单样式 */
.mobile-menu {
  background: #409EFF;

  .el-menu {
    border-right: none;

    .el-menu-item {
      height: 40px;
      line-height: 40px;
    }
  }
}

/* 背景图片和搜索框容器样式 */
.header-image-container {
  position: relative;
  width: 100%;
  display: inline-block;
}

.header-background-image {
  width: 100%;
  height: auto;
  display: block;
}

/* 搜索框定位样式 */
.search-container {
  position: absolute;
  bottom: 2%;
  left: 43%;
  width: 51vw;
  z-index: 10;

  @media (max-width: 768px) {
    width: 51vw;
    right: 5%;
    bottom: 2%;
  }

  @media (max-width: 480px) {
    width: 51vw;
    right: 3%;
    bottom: 2%;
  }
}

/* 输入框包装器样式 - 为自动补全提供定位上下文 */
.input-wrapper {
  position: relative;
  width: 100%;
}

/* 移动端tab样式优化 */
.mobile-tabs {
  :deep(.ant-tabs-tab) {
    font-size: 14px !important;
    padding: 8px 12px !important;
  }

  :deep(.ant-tabs-tab-btn) {
    font-size: 14px !important;
    font-weight: 500 !important;
  }

  @media (max-width: 480px) {
    :deep(.ant-tabs-tab) {
      font-size: 13px !important;
      padding: 6px 8px !important;
    }

    :deep(.ant-tabs-tab-btn) {
      font-size: 13px !important;
    }
  }
}

/* 移动端文章列表项样式优化 */
@media (max-width: 768px) {
  :deep(.ant-list .ant-list-item) {
    padding: 0 !important;
  }
}

/* 平板端样式优化 */
@media (min-width: 769px) and (max-width: 1199px) {
  /* 平板端头部样式 */
  .tablet-header {
    padding: 0 24px;
  }

  .tablet-header .logo {
    font-size: 22px;
  }

  .tablet-header .nav-menu {
    font-size: 16px;
  }

  .tablet-header .right-icons {
    gap: 20px;
  }

  /* 平板端tab样式 */
  .tablet-tabs :deep(.ant-tabs-tab) {
    font-size: 16px !important;
    padding: 10px 16px !important;
  }

  .tablet-tabs :deep(.ant-tabs-tab-btn) {
    font-size: 16px !important;
    font-weight: 500 !important;
  }

  .tablet-tabs :deep(.ant-tabs-content-holder) {
    padding-top: 20px;
  }

  /* 平板端热榜卡片样式 */
  .tablet-hot-card {
    margin-top: 20px;
  }

  .tablet-hot-card :deep(.el-card__header) {
    padding: 16px 20px;
  }

  .tablet-hot-card :deep(.el-card__body) {
    padding: 16px 20px;
  }

  /* 平板端文章列表样式 */
  .tablet-article-list :deep(.ant-list-item) {
    padding: 16px 0 !important;
    border-bottom: 1px solid #f0f0f0;
  }

  .tablet-article-list :deep(.ant-list-item:last-child) {
    border-bottom: none;
  }

  /* 平板端主体内容间距调整 */
  .app-main {
    padding: 18px;
  }
}

// 自动补全
.autoCompletion-container {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1000;
  margin: 1px 0 0 0;
  width: 100%;
  background: white;
  border: 1px solid #dcdfe6;
  border-top: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-height: 200px;
  overflow-y: auto;

  .autoCompletion-list {
    padding: 8px 12px;
    border-bottom: 1px solid #f0f0f0;
  }

  .autoCompletion-list:last-child {
    border-bottom: none;
  }

  .autoCompletion-list span {
    font-size: 14px;
    font-weight: normal;
    color: #666;
  }

  .autoCompletion-list:hover {
    cursor: pointer;
    background: #f5f7fa;
  }
}


  @media (max-width: 768px) {
    :deep(.el-drawer__header) {
      margin-bottom: 0 !important;
      padding: 0 !important;
    }
    :deep(.el-drawer__body) {
      padding: 0 !important;
      overflow: visible !important;
    }
    .sider-collapsed-button {
      position: absolute;
      inset-block-start: 18px;
      z-index: 2001;
      width: 34px;
      height: 24px;
      text-align: center;
      border-radius: 40px;
      right: -8px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #FFFFFF;
      color: rgba(0, 0, 0, 0.25);
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
}
</style>

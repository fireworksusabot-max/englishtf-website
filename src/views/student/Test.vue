<!--
  TEST:
    完成初始化header
-->
<template>
  <div class="app-container">
    <!-- 头部 -->
    <el-header
        :class="['app-header', { 'mobile-header': isMobile }]"
        height="auto"
    >
      <el-row align="middle" class="header-content">
        <!-- PC端显示完整logo和导航 -->
        <template v-if="!isMobile">
          <el-col :span="2">
            <div class="logo">
              <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%; width: 100%; cursor: pointer"
                   @click="onLogo"/>
            </div>
          </el-col>
          <el-col :span="12">
            <a-menu
                :items="leftTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="header_menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"/>
          </el-col>
          <el-col :span="10">
            <el-row style="height: 100%; width: 100%">
              <!--页眉_顶部栏_右侧_Class Task -->
              <el-col :span="18">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
        <span style="display: flex; align-items: center; margin-right: 16px; cursor: pointer;" @click="onMessage">
          <el-badge is-dot>
            <img src="@/assets/images/student/icon/message.png" style="width: 25px;"/>
            <span style="font-size: 18px; margin-left: 8px;">Message</span>
          </el-badge>
        </span>

                  <span style="display: flex; align-items: center; margin-right: 16px; cursor: pointer;"
                        @click="onCode">
          <el-badge is-dot>
            <img src="@/assets/images/student/icon/code.png" style="width: 28px;"/>
            <span style="font-size: 18px; margin-left: 8px;">Join</span>
          </el-badge>
        </span>

                  <span style="display: flex; align-items: center; cursor: pointer; font-size: 18px;"
                        @click="onAboutUs">
          <img src="@/assets/images/student/icon/about_us.png" style="width: 25px; margin-right: 8px;"/>
          About us
        </span>
                </div>
              </el-col>

              <!--页眉_顶部栏_右侧_用户头像 -->
              <el-col :span="5">
                <div class="avatar-container"
                     style="display: flex; align-items: center; height: 100%; justify-content: flex-end; padding-right: 10px;">
                  <!-- 下拉菜单 -->
                  <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
                    <div class="avatar-wrapper" style="display: flex; align-items: center; cursor: pointer;">
                      <img class="user-avatar logo" src="@/assets/logo/EnglishTF_logo.svg"
                           style="width: 32px; height: 32px; border-radius: 50%;"/>
                      <el-icon style="margin-left: 6px;">
                        <caret-bottom/>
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
          <!--<el-col :span="16">-->
          <!--  <el-menu-->
          <!--      mode="horizontal"-->
          <!--      background-color="#409EFF"-->
          <!--      text-color="#fff"-->
          <!--      active-text-color="#ffd04b"-->
          <!--  >-->
          <!--    <el-menu-item index="1">首页</el-menu-item>-->
          <!--    <el-menu-item index="2">产品</el-menu-item>-->
          <!--    <el-menu-item index="3">关于</el-menu-item>-->
          <!--  </el-menu>-->
          <!--</el-col>-->
        </template>

        <!-- 移动端显示简化版 -->
        <template v-else>
          <el-col :span="4">
            <div class="mobile-logo">
              <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%; width: 100%; cursor: pointer"
                   @click="onLogo"/>
            </div>
          </el-col>
          <el-col :span="9">
            <a-menu
                :items="leftTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="mobile_header_menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"/>
          </el-col>
          <el-col :span="7">
            <a-menu
                :items="rightTabsValue"
                :selectedKeys="rightSelectedKeys"
                class="right_header_menu"
                mode="horizontal"
                theme="light"
                @click="onRightItem">
              <template #itemRender="{ item }">
    <span style="display: flex; align-items: center;">
      <el-badge v-if="item.hasBadge" is-dot>
        <span>{{ item.label }}</span>
      </el-badge>
      <span v-else>{{ item.label }}</span>
    </span>
              </template>
            </a-menu>
          </el-col>
          <!--页眉_顶部栏_右侧_用户头像 -->
          <el-col :span="4">
              <!-- 下拉菜单 -->
              <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
                <div class="avatar-wrapper" style="display: flex; align-items: center; cursor: pointer;">
                  <img class="user-avatar logo" src="@/assets/logo/EnglishTF_logo.svg"
                       style="width: 32px; height: 32px; border-radius: 50%;"/>
                  <el-icon style="margin-left: 6px;">
                    <caret-bottom/>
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

    <!-- 内容主体 -->
    <el-main class="app-main">
      <el-row :justify="'center'">
        <el-col :span="12">
          <div v-for="i in 50" :key="i">内容行 {{ i }}</div>
        </el-col>
      </el-row>
    </el-main>
  </div>
</template>

<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import {useBreakpoints} from '@vueuse/core'
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";
import useUserStore from "../../store/modules/user.js";

// 响应式断点检测
const breakpoints = useBreakpoints({
  mobile: 768,
  tablet: 992,
  desktop: 1200
})

const isMobile = breakpoints.smaller('mobile')
const showMobileMenu = ref(false)

// 监听窗口变化
const handleResize = () => {
  if (!isMobile.value) {
    showMobileMenu.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})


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
    label: 'My Tasks',
    title: 'My Tasks',
  }
])

const userStore = useUserStore()
const rightTabsValue = ref([
  {
    key: 'message',
    label: 'Message',
    title: 'Message',
    hasBadge: true
  },
  {
    key: 'join',
    label: 'Join',
    title: 'Join',
    hasBadge: true
  },
  {
    key: 'about',
    label: 'About us',
    title: 'About us',
    hasBadge: false
  }
])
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
  //background: #409EFF;
  //color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  .header-content {
    //padding: 0 20px;
    height: 60px;
    //max-width: 1200px;
  }
}

/* PC端头部 */
.logo {
  padding: 5px;
  width: 80px;
  height: 60px;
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
</style>

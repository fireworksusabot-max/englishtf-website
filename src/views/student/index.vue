<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import {useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints({
  mobile: 768,    // < 768px 视为移动端
  tablet: 992,   // 768-992 视为平板
  desktop: 1200   // > 992 视为PC
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px
const showMobileMenu = ref(false)

// 计算属性，根据屏幕尺寸返回不同的 size
const computeInputSize = computed(() => {
  if (isMobile.value) return 'small'
  if (isTablet.value) return 'default'
  if (isDesktop.value) return 'large'
  return 'default' // 默认值
})


import {Search} from '@element-plus/icons-vue'
import useUserStore from '@/store/modules/user'
import {ElMessage, ElMessageBox} from "element-plus";
import {listArticleType} from "../../api/article/articleType.js";
import {getArticleInfo, publishList} from "../../api/article/articleInfo.js";
import {useRouter} from 'vue-router'
import useArticleInfoStore from "../../store/modules/articleInfo.js";
import {listHotArticlesInfo, refreshHotArticlesByUser} from "../../api/hotArticles/hotArticles.js";
import MessageInfo from '@/layout/components/messageInfo/index.vue';
import CodeInfo from "@/layout/components/codeInfo/index.vue";
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";
import {getAutoCompletionDataList, searchArticles} from "../../api/es/articleSearchController.js";
import useArticleTypeStore from "@/store/modules/articleInfoType";

const rotation = ref(0)
const refreshIcon = ref(null)
const articleTypeStore = useArticleTypeStore();
const isOpenDialog = ref(false);
const messageInfo = ref();
const codeInfo = ref();
const router = useRouter()
const articleInfoStore = useArticleInfoStore()
//任务数量
const classTaskNum = ref(0)
const userStore = useUserStore()
const keyword = ref('')
const mode = ref('top');
const activeKey = ref();
const tabsValue = ref([])
const count = 3;
const initLoading = ref(true);
const loading = ref(false);
const data = ref([]);
const list = ref([]);
const total = ref('');
const queryParams = ref({
  pageNum: '1',
  pageSize: 10,
  articleTypeId: ''
});
const hotArticlesInfoList = ref([]);    // 文章热榜列表
const hotArticlesInfoListParams = ref({
  pageNum: '1',
  pageSize: '5',
});
const searchArticleResult = ref('')
const leftMobileSelectedKeys =ref([''])
const isShowSearchArticleResult = ref(false)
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
const mobileTabsValue = ref([
  {
    key: 'home',
    label: 'Home',
    title: 'Home',
    hasBadge: true
  },
  {
    key: 'myTasks',
    label: 'My Tasks',
    title: 'My Tasks',
    hasBadge: true
  },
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
const leftSelectedKeys = ref(['0'])
const autoCompletionDataList = ref([])
const showDig = ref(false)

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

function onLogo() {
  isOpenDialog.value = false;
  router.push("/student");
}

/** PC_搜索功能 */
function onSearch() {
  // console.log('搜索==>',text)
  if (keyword.value) {
    articleTypeStore.setKeyWord(keyword.value)
    searchArticles(keyword.value).then(res => {
      const resolvedRoute = router.resolve('/student/typeJumpView');
      window.open(resolvedRoute.href, '_blank');
    })
  }
}
/** iPad_mobile_搜索功能 */
function onMobileSearch() {
  if (keyword.value) {
    articleTypeStore.setKeyWord(keyword.value)
    searchArticles(keyword.value).then(res => {
      // isShowSearchArticleResult.value = true
      // TextList.value = res
      const resolvedRoute = router.resolve('/student/typeJumpView');
      window.open(resolvedRoute.href, '_self');
    })
  }
}

/** 自动补全函数 */
const autoCompletion = () => {
  console.log('自动补全函数')
  if (keyword.value === '') {
    showDig.value = false
    return
  }
  getAutoCompletionDataList(keyword.value).then(res => {
    showDig.value = true
    autoCompletionDataList.value = res
  })
}

/** pc_自动补全项点击事件 */
const autoCompletionClick = (item) => {
  keyword.value = item
  showDig.value = false
  onSearch() // 点击建议项后自动搜索
}


/** ipad_移动端_自动补全项点击事件 */
const autoMobileCompletionClick = (item) => {
  keyword.value = item
  showDig.value = false
  onMobileSearch() // 点击建议项后自动搜索
}

/** 触发tabs */
function tabClick(val) {
  queryParams.value.pageNum = 1
  queryParams.value.articleTypeId = val

  // 非移动段热榜Tab
  if (!("hot-topic"===val && isMobile)) {
    getTextListByTypeList(queryParams.value)
  }
};

/** 刷新热榜 */
function onRefresh() {
  // 重置为0度（确保每次点击都从0开始）
  rotation.value = 0

  // 强制重绘技巧
  requestAnimationFrame(() => {
    // 旋转360度
    rotation.value = 360

    // 0.8秒后重置（与transition时间一致）
    setTimeout(() => {
      rotation.value = 0
    }, 800)
  })

  // 刷新获取最新热榜文章信息列表
  refreshHotArticlesByUser().then(res => {
    if (res.code === 200) {
      hotArticlesInfoList.value = res.rows;
    }
    ElMessage.success("The Hot Topic has been refreshed~")
  })

}

/** 页眉下拉菜单 */
function handleCommand(command) {
  switch (command) {
    case "logout":
      logout();
      break;
    default:
      break;
  }
}

/** 退出系统 */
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

//文章列表
const TextList = ref([]);

/** 获取文字类型列表 */
function getTextTypeList(req) {
  listArticleType(req).then(res => {
    if (res.code === 200) {
      tabsValue.value = res.rows
      activeKey.value = res.rows[0].articleTypeId
      queryParams.value.articleTypeId = res.rows[0].articleTypeId
      getTextListByTypeList(queryParams.value);
    }
  })
}

/** 通过请求参数,查询文章列表 */
function getTextListByTypeList(req) {
  publishList(req).then(res => {
    if (res.code === 200) {
      TextList.value = res.rows
      total.value = res.total
    }
  })
}

/** 当前页码 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  getTextListByTypeList(queryParams.value)
}

/** 跳转具体文章页面 */
function onClickArticle(item) {
  getArticleInfo(item.articleId).then(res => {
    if(res.code === 200) {
      articleInfoStore.setArticleInfo(res.data)
      router.push('/articleInfo')
    } else{
      ElMessage.error(res.msg)
    }

  })
}

/** 初次获取文章热榜列表 */
function initHotArticles(query) {
  listHotArticlesInfo(query).then(res => {
    if (res.code === 200) {
      hotArticlesInfoList.value = res.rows;
    }
  })
}

/** 点击文章热榜Title事件 */
function onArticleTitle(item) {
  getArticleInfo(item.articleId).then(res => {
    if (res.code === 200) {
      onClickArticle(res.data)
    }
  })
}

/** 点击消息 */
function onMessage() {
  isOpenDialog.value = false;
  messageInfo.value.reset("Message", "正确", true);
}

/** 点击code */
function onCode() {
  isOpenDialog.value = false;
  codeInfo.value.reset("Code", "正确", true);
}

/** 点击About us */
function onAboutUs() {
  isOpenDialog.value = true;
}

const messages = ref([]);

onMounted(() => {
  initLoading.value = false;
  getTextTypeList(null);
  initHotArticles(hotArticlesInfoListParams.value);
})
</script>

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
              <!--页眉_顶部栏_右侧_Class Task -->
              <el-col :span="21">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
                  <span
                      style="display: flex; align-items: center; margin-right: 16px; cursor: pointer"
                      @click="onMessage"
                  >
                    <el-badge is-dot>
                      <img src="@/assets/images/student/icon/message.png" style="width: 25px" />
                      <span style="font-size: 18px; margin-left: 8px">Message</span>
                    </el-badge>
                  </span>

                  <span
                      style="display: flex; align-items: center; margin-right: 16px; cursor: pointer"
                      @click="onCode"
                  >
                    <el-badge is-dot>
                      <img src="@/assets/images/student/icon/code.png" style="width: 28px" />
                      <span style="font-size: 18px; margin-left: 8px">Join</span>
                    </el-badge>
                  </span>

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
                </div>
              </el-col>

              <!--页眉_顶部栏_右侧_用户头像 -->
              <el-col :span="3">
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
              <!--页眉_顶部栏_右侧_Class Task -->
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
                      style="display: flex; align-items: center; margin-right: 12px; cursor: pointer"
                      @click="onCode"
                  >
                    <el-badge is-dot>
                      <img src="@/assets/images/student/icon/code.png" style="width: 24px" />
                      <span style="font-size: 16px; margin-left: 6px">Join</span>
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

              <!--页眉_顶部栏_右侧_用户头像 -->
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
          <el-col :span="16">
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

    <!-- 内容主体 -->
    <el-main  class="app-main">
      <!--背景图和搜索框容器_START-->
      <div v-if="!isOpenDialog" class="header-image-container">
        <img
            class="header-background-image"
            src="@/assets/images/student/home_header.png"
        />

        <!--PC端_搜索框_START-->
        <div v-if="isDesktop" class="search-container">
          <div class="input-wrapper">
            <el-input
                v-model="keyword"
                class="header_topbar_search_input"
                clearable
                placeholder="Please Input"
                :size="computeInputSize"
                @input="autoCompletion"
            >
              <template #append>
                <el-icon style="cursor: pointer" @click="onSearch(keyword)">
                  <Search />
                </el-icon>
              </template>
            </el-input>
            <!--自动补全_START-->
            <div class="autoCompletion-container" v-if="showDig">
              <div
                  v-for="(item,index) in autoCompletionDataList"
                  :key="index"
                  class="autoCompletion-list"
                  @click="autoCompletionClick(item)"
              >
                <span>{{ item }}</span>
              </div>
            </div>
            <!--自动补全_END-->
          </div>
        </div>
        <!--PC端_搜索框_END-->

        <!--iPad_移动端_搜索框_START-->
        <div v-if="!isDesktop" class="search-container">
          <div class="input-wrapper">
            <el-input
                v-model="keyword"
                class="header_topbar_search_input"
                clearable
                placeholder="Please Input"
                :size="computeInputSize"
                @input="autoCompletion"
            >
              <template #append>
                <!--<el-icon style="cursor: pointer" @click="onMobileSearch(keyword)">-->
                <el-icon style="cursor: pointer">
                  <Search />
                </el-icon>
              </template>
            </el-input>
            <!--自动补全_START-->
            <div class="autoCompletion-container" v-if="showDig">
              <div
                  v-for="(item,index) in autoCompletionDataList"
                  :key="index"
                  class="autoCompletion-list"
                  @click="autoMobileCompletionClick(item)"
              >
                <span>{{ item }}</span>
              </div>
            </div>
            <!--自动补全_END-->
          </div>
        </div>
        <!--iPad_移动端_搜索框_END-->

      </div>
      <!--背景图和搜索框容器_END-->

      <!--PC端_正文_START-->
      <a-row v-if="isDesktop && !isOpenDialog">
        <a-col
            :xs="{ span: 24, offset: 0 }"
            :sm="{ span: 24, offset: 0 }"
            :md="{ span: 14, offset: 1 }"
            :lg="{ span: 14, offset: 5 }"
            :xl="{ span: 11, offset: 5 }"
            :style="isMobile ? 'padding: 0 15px; margin-bottom: 20px;' : isTablet ? 'padding: 0; margin-right: 6px; margin-bottom: 20px;' : 'padding-left: 3vw'"
        >
          <!--文章tab-->
          <a-tabs

              v-if="!isShowSearchArticleResult"
              v-model:activeKey="activeKey"
              :style="{ height: '200px', width: '100%' }"
              :size="isMobile ? 'default' : isTablet ? 'default' : 'large'"
              :class="{ 'mobile-tabs': isMobile, 'tablet-tabs': isTablet }"
              tab-position="top"
              @tabClick="tabClick"
          >
            <!-- 普通文章分类tabs -->
            <a-tab-pane
                v-for="(item,index) in tabsValue"
                :key="item.articleTypeId"
                :tab="`${item.articleTypeName}`"
            >
              <!--PC_正文文章列表_START-->
              <a-list
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item style="padding: 0; cursor: pointer" @click="onClickArticle(item)">
                    <img :src="item.articleCover" alt="logo" :width="isMobile ? '120' : '272'" />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta style="margin-left: 5px">
                        <template #title>
                          <div
                              style="cursor:pointer; font-size: 16px"
                              @click="onClickArticle(item)"
                              v-html="isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                          ></div>
                        </template>
                        <template #description>
                          <div
                              style="font-size: 16px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                          ></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>

              <!--平板端_正文文章列表_START-->
              <a-list
                  v-if="isTablet"
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list tablet-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item style="height: 160px; padding:0; cursor:pointer" @click="onClickArticle(item)">
                    <img
                        :src="item.articleCover"
                        alt="cover"
                        style="width: 160px; height: 125px; object-fit: cover; border-radius: 6px;"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta style="margin-left: 8px">
                        <template #title>
                          <div
                              style="cursor: pointer; font-size: 16px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                          ></div>
                        </template>
                        <template #description>
                          <div
                              style="font-size: 14px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                          ></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>
              <!--平板端_正文文章列表_END-->

              <el-divider style="margin: 8px 0 8px 0" />

              <el-pagination
                  v-if="isDesktop || isTablet"
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="total,prev, pager, next, jumper"
                  @current-change="handleCurrentChange"
              />
              <el-pagination
                  v-if="isMobile"
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="prev, pager, next"
                  @current-change="handleCurrentChange"
              />
            </a-tab-pane>

          </a-tabs>
        </a-col>
        <!--正文中间列表结束-->

        <!--正文右侧_热榜开始 (仅PC端显示)-->
        <a-col
            :md="{ span: 7, offset: 1 }"
            :lg="{ span: 7, offset: 1 }"
            :xl="{ span: 7, offset: 1 }"
            style="padding-left: 4vw"
        >
          <el-card class="update-log">
            <template v-slot:header>
              <div class="clearfix">
                <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px" />
                <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      ref="refreshIcon"
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 16px; margin-left: 5px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="large">
                <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId">
                  <el-row>
                    <el-col :span="1">
                      <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                      <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                      <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                      <span v-else style="color: #a1a3a6;font-size: 16px">{{ index + 1 }}</span>
                    </el-col>
                    <el-col :span="23">
                      <div style="cursor: pointer;" @click="onArticleTitle(item)">
                        <!--<el-row-->
                          <!--<el-col-->
                          <!--    :md="{ span: 9}"-->
                          <!--    :lg="{ span: 12}"-->
                          <!--    :xl="{ span: 9}"-->
                          <!--&gt;-->
                          <!--  <img :src="item.articleCover" alt="logo" width="102" />-->
                          <!--</el-col>-->
                          <!--<el-col-->
                          <!--    :md="{ span: 15}"-->
                          <!--    :lg="{ span: 12}"-->
                          <!--    :xl="{ span: 15}"-->
                          <!--    style="font-size: 16px;">-->
                          <!--  <span>{{ item.articleTitle }}</span>-->
                          <!--</el-col>-->
                        <!--</el-row>-->
                        <el-row style="display: flex; gap: 10px; align-items: flex-start;">
                          <img :src="item.articleCover" alt="logo" width="102" />
                          <span style="font-size: 16px; flex: 1; word-break: break-word;">{{ item.articleTitle }}</span>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
              </a-list>
            </div>
          </el-card>
        </a-col>
      </a-row>
      <!--PC端_正文_END-->


      <!--iPad端_正文_START-->
      <a-row v-if="isTablet && !isOpenDialog">
        <!--
            :xs="{ span: 24, offset: 0 }"
            :sm="{ span: 24, offset: 0 }"
            :md="{ span: 14, offset: 1 }"
            :lg="{ span: 14, offset: 5 }"
            :xl="{ span: 11, offset: 5 }"
        -->
        <a-col
            :xs="{ span: 24, offset: 0 }"
            :sm="{ span: 24, offset: 0 }"
            :md="{ span: 14, offset: 1 }"
            :lg="{ span: 14, offset: 0 }"
            :xl="{ span: 11, offset: 0 }"
            :style="isMobile ? 'padding: 0 15px; margin-bottom: 20px;' : isTablet ? 'padding: 0; margin-right: 6px; margin-bottom: 20px;' : 'padding-left: 3vw'"
        >
          <!--文章tab-->
          <a-tabs
              v-if="!isShowSearchArticleResult"
              v-model:activeKey="activeKey"
              :style="{ height: '200px', width: '100%' }"
              :size="isMobile ? 'default' : isTablet ? 'default' : 'large'"
              :class="{ 'mobile-tabs': isMobile, 'tablet-tabs': isTablet }"
              tab-position="top"
              @tabClick="tabClick"
          >
            <!-- 普通文章分类tabs -->
            <a-tab-pane
                v-for="(item,index) in tabsValue"
                :key="item.articleTypeId"
                :tab="`${item.articleTypeName}`"
            >

              <!--平板端_正文文章列表_START-->
              <a-list
                  v-if="isTablet"
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list tablet-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item style="height: 160px; padding:0; cursor:pointer" @click="onClickArticle(item)">
                    <img
                        :src="item.articleCover"
                        alt="cover"
                        style="width: 160px; height: 125px; object-fit: cover; border-radius: 6px;"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta style="margin-left: 8px">
                        <template #title>
                          <div
                              style="cursor: pointer; font-size: 16px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                          ></div>
                        </template>
                        <template #description>
                          <div
                              style="font-size: 14px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                          ></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>
              <!--平板端_正文文章列表_END-->


              <el-divider style="margin: 8px 0 8px 0" />

              <el-pagination
                  v-if="isDesktop || isTablet"
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="total,prev, pager, next, jumper"
                  @current-change="handleCurrentChange"
              />
              <el-pagination
                  v-if="isMobile"
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="prev, pager, next"
                  @current-change="handleCurrentChange"
              />
            </a-tab-pane>
          </a-tabs>
        </a-col>
        <!--正文中间列表结束-->

        <!--正文右侧_热榜开始 (仅平板端显示)
            :xs="{ span: 8, offset: 0 }"
            :sm="{ span: 8, offset: 0 }"
            :md="{ span: 8, offset: 0 }"
        -->
        <a-col
            v-if="isTablet"
            :md="{ span: 8, offset: 0 }"
            :lg="{ span: 8, offset: 2 }"
            :xl="{ span: 8, offset: 1 }"
            style="padding: 0; margin-left: 16px"
        >
          <el-card style="padding: 0 !important;">
            <template v-slot:header>
              <div>
                <img src="@/assets/images/student/icon/hot.png" style="width: 22px;height: 22px" />
                <span style="font-size: 16px;padding-top: 10px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="default">
                <a-list-item
                    v-for="(item,index) in hotArticlesInfoList"
                    :key="item.articleId"
                    :style="{ padding:0 }"
                >
                  <el-row>
                    <el-col :span="2">
                      <span v-if="index===0" style="color: #ff403a;font-size: 14px">1</span>
                      <span v-else-if="index===1" style="color: #ff9500;font-size: 14px">2</span>
                      <span v-else-if="index===2" style="color: #fc0;font-size: 14px">3</span>
                      <span v-else style="color: #a1a3a6;font-size: 14px">{{ index + 1 }}</span>
                    </el-col>
                    <el-col :span="22">
                      <div style="cursor: pointer;" @click="onArticleTitle(item)">
                        <el-row>
                          <el-col
                              :xs="{ span: 8, offset: 0 }"
                              :sm="{ span: 8, offset: 0 }"
                              :md="{ span: 8, offset: 0 }"
                          >
                            <img
                                :src="item.articleCover"
                                alt="logo"
                                style="width: 100%; max-width: 80px; height: 60px; object-fit: cover; border-radius: 4px;"
                            />
                          </el-col>
                          <el-col
                              :xs="{ span: 16, offset: 0 }"
                              :sm="{ span: 16, offset: 0 }"
                              :md="{ span: 16, offset: 0 }"
                              style="margin-left: 0px;"
                          >
                            <div
                                style="
                                display: -webkit-box;
                                -webkit-line-clamp: 3;
                                -webkit-box-orient: vertical;
                                overflow: hidden;
                                font-size: clamp(10px, 2vw, 12px);
                              "
                            >
                              {{ item.articleTitle }}
                            </div>
                          </el-col>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
              </a-list>
            </div>
          </el-card>
        </a-col>
        <!--正文右侧_热榜结束 (仅平板端显示)-->
      </a-row>
      <!--iPad端_正文_END-->

      <!--移动端_正文_START-->
      <a-row v-if="isMobile && !isOpenDialog">
        <a-col
            :xs="{ span: 24, offset: 0 }"
            :sm="{ span: 24, offset: 0 }"
            :md="{ span: 14, offset: 1 }"
            :lg="{ span: 14, offset: 5 }"
            :xl="{ span: 11, offset: 5 }"
            :style="isMobile ? 'padding: 0 15px; margin-bottom: 20px;' : isTablet ? 'padding: 0; margin-right: 6px; margin-bottom: 20px;' : 'padding-left: 3vw'"
        >
          <!--文章tab-->
          <a-tabs
              v-if="!isShowSearchArticleResult"
              v-model:activeKey="activeKey"
              :style="{ height: '200px', width: '100%' }"
              :size="isMobile ? 'default' : isTablet ? 'default' : 'large'"
              :class="{ 'mobile-tabs': isMobile, 'tablet-tabs': isTablet }"
              tab-position="top"
              @tabClick="tabClick"
          >
            <!-- 普通文章分类tabs -->
            <a-tab-pane
                v-for="(item,index) in tabsValue"
                :key="item.articleTypeId"
                :tab="`${item.articleTypeName}`"
            >

              <!--移动端_正文文章列表_START-->
              <a-list
                  v-if="isMobile"
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item style="height: 110px"  @click="onClickArticle(item)">
                    <img
                        :src="item.articleCover"
                        alt="logo"
                        style="width: 100px; height: 75px; object-fit: cover; border-radius: 6px;"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta style="margin-left: 12px">
                        <template #title>
                          <div
                              style="cursor:pointer; font-size: 14px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                          ></div>
                        </template>
                        <template #description>
                          <div
                              style="font-size: 10px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                          ></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>
              <!--移动端_正文文章列表_END-->

              <el-divider style="margin: 8px 0 8px 0" />

              <el-pagination
                  v-if="isDesktop || isTablet"
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="total,prev, pager, next, jumper"
                  @current-change="handleCurrentChange"
              />
              <el-pagination
                  v-if="isMobile"
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="prev, pager, next"
                  @current-change="handleCurrentChange"
              />
            </a-tab-pane>

            <!-- 移动端专用热榜tab -->
            <a-tab-pane v-if="isMobile" key="hot-topic" tab="Hot Topic">
              <div class="mobile-hot-topic">
                <div style="display: flex; align-items: center; margin-bottom: 16px;">
                  <img
                      src="@/assets/images/student/icon/hot.png"
                      style="width: 26px;height: 26px; margin-right: 8px;"
                  />
                  <span style="font-size: 18px; font-weight: 500;">Hot Topic</span>
                  <span
                      style="margin-left: auto; cursor: pointer; display: flex; align-items: center;"
                      @click="onRefresh"
                  >
                    <img
                        src="@/assets/images/student/icon/refresh.png"
                        :style="{width: '18px', height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                    />
                    <span style="font-size: 14px;">Refresh</span>
                  </span>
                </div>
                <a-list size="large">
                  <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId">
                    <div style="display: flex; align-items: center; width: 100%;">
                      <span style="margin-right: 12px; font-weight: bold; min-width: 20px;">
                        <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                        <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                        <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                        <span v-else style="color: #a1a3a6;font-size: 16px">{{ index + 1 }}</span>
                      </span>
                      <div
                          style="cursor: pointer; flex: 1; display: flex; align-items: center;"
                          @click="onArticleTitle(item)"
                      >
                        <img
                            :src="item.articleCover"
                            alt="logo"
                            style="width: 80px; height: 60px; object-fit: cover; margin-right: 12px; border-radius: 4px;"
                        />
                        <div style="flex: 1;">
                          <div
                              style="font-size: 14px; line-height: 1.4; color: #333; font-weight: 500;"
                          >
                            {{ item.articleTitle }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </a-list-item>
                </a-list>
              </div>
            </a-tab-pane>
          </a-tabs>
        </a-col>
        <!--正文中间列表结束-->

        <!--正文右侧_热榜开始 (仅PC端显示)-->
        <a-col
            v-if="isDesktop"
            :md="{ span: 7, offset: 1 }"
            :lg="{ span: 7, offset: 1 }"
            :xl="{ span: 7, offset: 1 }"
            style="padding-left: 4vw"
        >
          <el-card class="update-log">
            <template v-slot:header>
              <div class="clearfix">
                <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px" />
                <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 16px; margin-left: 5px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="large">
                <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId">
                  <el-row>
                    <el-col :span="1">
                      <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                      <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                      <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                      <span v-else style="color: #a1a3a6;font-size: 16px">{{ index + 1 }}</span>
                    </el-col>
                    <el-col :span="23">
                      <div style="cursor: pointer;" @click="onArticleTitle(item)">
                        <el-row>
                          <el-col :span="9">
                            <img :src="item.articleCover" alt="logo" width="102" />
                          </el-col>
                          <el-col :span="15" style="font-size: 16px;">
                            {{ item.articleTitle }}
                          </el-col>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
              </a-list>
            </div>
          </el-card>
        </a-col>

        <!--正文右侧_热榜开始 (仅平板端显示)-->
        <a-col
            v-if="isTablet"
            :xs="{ span: 8, offset: 0 }"
            :sm="{ span: 8, offset: 0 }"
            :md="{ span: 8, offset: 0 }"
            style="padding: 0; margin-left: 16px"
        >
          <el-card style="padding: 0 !important;">
            <template v-slot:header>
              <div>
                <img src="@/assets/images/student/icon/hot.png" style="width: 22px;height: 22px" />
                <span style="font-size: 16px;padding-top: 10px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="default">
                <a-list-item
                    v-for="(item,index) in hotArticlesInfoList"
                    :key="item.articleId"
                    :style="{ padding:0 }"
                >
                  <el-row>
                    <el-col :span="2">
                      <span v-if="index===0" style="color: #ff403a;font-size: 14px">1</span>
                      <span v-else-if="index===1" style="color: #ff9500;font-size: 14px">2</span>
                      <span v-else-if="index===2" style="color: #fc0;font-size: 14px">3</span>
                      <span v-else style="color: #a1a3a6;font-size: 14px">{{ index + 1 }}</span>
                    </el-col>
                    <el-col :span="22">
                      <div style="cursor: pointer;" @click="onArticleTitle(item)">
                        <el-row>
                          <el-col
                              :xs="{ span: 8, offset: 0 }"
                              :sm="{ span: 8, offset: 0 }"
                              :md="{ span: 8, offset: 0 }"
                          >
                            <img
                                :src="item.articleCover"
                                alt="logo"
                                style="width: 100%; max-width: 80px; height: 60px; object-fit: cover; border-radius: 4px;"
                            />
                          </el-col>
                          <el-col
                              :xs="{ span: 16, offset: 0 }"
                              :sm="{ span: 16, offset: 0 }"
                              :md="{ span: 16, offset: 0 }"
                              style="margin-left: 0px;"
                          >
                            <div
                                style="
                                display: -webkit-box;
                                -webkit-line-clamp: 3;
                                -webkit-box-orient: vertical;
                                overflow: hidden;
                                font-size: clamp(10px, 2vw, 12px);
                              "
                            >
                              {{ item.articleTitle }}
                            </div>
                          </el-col>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
              </a-list>
            </div>
          </el-card>
        </a-col>
        <!--正文右侧_热榜结束 (仅平板端显示)-->
      </a-row>
      <!--移动端_正文_END-->


      <!--PC端_关于我们-START-->
      <div v-if="isDesktop && isOpenDialog" style="width: 100%">
        <img src="@/assets/images/visitor/About_us.jpg" style="width: 100%; height: 100vh"/>
      </div>
      <!--PC端_关于我们-END-->

      <!--iPad端_移动端_关于我们-START-->
      <div v-if="(isTablet || isMobile)&& isOpenDialog" style="width: 100%">
        <img src="@/assets/images/visitor/About_us.jpg" style="width: 100vw;"/>
      </div>
      <!--iPad端_关于我们-END-->

      <!-- PC端_消息-START -->
      <MessageInfo  ref="messageInfo"/>
      <!-- PC端_消息-END -->

      <!-- PC端_Code-START -->
      <CodeInfo  ref="codeInfo"/>
      <!-- PC端_Code-END -->
    </el-main>



  </div>
</template>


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
</style>

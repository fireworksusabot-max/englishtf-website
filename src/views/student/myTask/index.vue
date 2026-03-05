<template>
  <!--PC端_页眉开始-->
  <div v-if="isDesktop" class="header">
    <!--页眉_顶部栏-->
    <div class="header_topbar">
      <el-row class="header_topbar_row">
        <!--页眉_顶部栏_左侧logo-->
        <el-col :span="2">
          <div style="width: 80px; height: 60px; margin-left: 30px">
            <img src="@/assets/logo/EnglishTF_logo.svg"
                 style="height: 100%; width: 100%; cursor: pointer"
                 @click="onLogo"/>
          </div>
        </el-col>
        <el-col :span="10">
          <a-menu
              :items="leftTabsValue"
              :selectedKeys="leftSelectedKeys"
              class="header_menu"
              mode="horizontal"
              theme="light"
              @click="onLeftItem"/>
        </el-col>
        <!--页眉_顶部栏_右侧-->
        <el-col :span="12">
          <div>
            <el-row style="float: right; height: 8vh">
              <!--页眉_顶部栏_右侧_Class Task-->
              <el-col>
                <div class="header_topbar_right_ClassTask">
                  <span @click="onMessage">
                     <el-badge is-dot>
                        <img src="@/assets/images/student/icon/message.png" style="width: 25px;"/>
                        <span style="cursor: pointer;font-size: 18px;">Message</span>
                     </el-badge>
                  </span>
                  <span @click="onCode">
                    <el-badge is-dot>
                    <img src="@/assets/images/student/icon/code.png" style="width: 28px;margin-left: 1vw"/>
                    <span style="cursor: pointer;font-size: 18px;">Join</span>
                  </el-badge>
                  </span>

                  <span style="cursor: pointer;font-size: 18px; margin-left: 8px" @click="onAboutUs">
                    <img src="@/assets/images/student/icon/about_us.png" style="width: 25px;"/>
                    About us
                  </span>
                </div>
              </el-col>
              <!--页眉_顶部栏_右侧_用户头像-->
              <el-col :span="12">
                <!--页眉_顶部栏_右侧_用户头像_下拉菜单-->
                <div class="avatar-container">
                  <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
                    <div class="avatar-wrapper">
                      <img :src="userStore.avatar" class="user-avatar"/>
                      <el-icon>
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
          </div>
        </el-col>
      </el-row>
    </div>
    <!--页眉结束-->

    <!-- 我的任务-START-->
    <div v-if="!isOpenDialog" style="width: 100%;height: 92vh">
      <el-row style="width: 100%;height: 100%">
        <!--左布局_菜单栏-START-->
        <el-col :span="3" class="left_menu_col">
          <el-scrollbar :class="sideTheme" class="el_scrollbar" wrap-class="scrollbar-wrapper">
            <el-menu
                :active-text-color="theme"
                :collapse="isCollapse"
                :collapse-transition="false"
                :default-active="activeMenu"
                :unique-opened="true"
                mode="vertical"
                router
                text-color="1F1F1F"
            >

              <!--menu-分组2-START-->
              <el-sub-menu :open="openedMenus" :index="'SUMB_MENU_1'">
                <template #title>
                  <span @click="onActiveTaskClassMenuItem()">
                    <el-icon>
                      <icon-menu/>
                    </el-icon>
                    <span style="font-size: 18px">小组任务</span>
                  </span>
                </template>
                <el-menu-item
                    v-for="(item,index) in menuClassList"
                    :key="index"
                    :index="CLASS_TASK_PATH + item.classId.toString()"
                    class="menu-item"
                    @click="onActiveTaskClassMenuItem(item)">
                  <el-icon>
                    <icon-menu/>
                  </el-icon>
                  <span>{{ item.className }}</span>
                </el-menu-item>
              </el-sub-menu>
              <!--menu-分组2-END-->

            </el-menu>
          </el-scrollbar>
        </el-col>
        <!--左布局_菜单栏-END-->

        <!--右布局-START-->
        <el-col :span="20">
          <!--菜单树级显示-->
          <el-row class="router_row">
            <router-view/>
          </el-row>
        </el-col>
        <!--右布局-END-->

      </el-row>
    </div>
    <!-- 我的任务-END-->
  </div>
  <!--PC端_页眉结束-->

  <!--iPad端_页眉开始-->
  <!--页眉开始-->
  <div v-if="isTablet || isMobile">
    <Header @handleSearchArticleInfoList="searchArticleInfoList" @handleGetArticleListByTypeId="getArticleListByTypeId"/>
  </div>
  <!--iPad端_页眉结束-->

  <!-- iPad端_我的任务-START-->
  <div v-if="isTablet" style="width: 100%;height: calc(100vh - 50px)">
    <el-row style="width: 100%;height: 100%">
      <!--左布局_菜单栏-START-->
      <el-col :span="4" class="left_menu_col">
        <el-scrollbar :class="sideTheme" class="el_scrollbar" wrap-class="scrollbar-wrapper">
          <el-menu
              :active-text-color="theme"
              :collapse="isCollapse"
              :collapse-transition="false"
              :default-active="activeMenu"
              :unique-opened="true"
              mode="vertical"
              router
              text-color="1F1F1F"
          >

            <!--menu-分组2-START-->
            <el-sub-menu :open="openedMenus" :index="'SUMB_MENU_1'">
              <template #title>
                  <span @click="onActiveTaskClassMenuItem()">
                    <el-icon>
                      <icon-menu/>
                    </el-icon>
                    <span style="font-size: 12px">小组任务</span>
                  </span>
              </template>
              <el-menu-item
                  v-for="(item,index) in menuClassList"
                  :key="index"
                  :index="CLASS_TASK_PATH + item.classId.toString()"
                  class="menu-item"
                  @click="onActiveTaskClassMenuItem(item)">
                <el-icon>
                  <icon-menu/>
                </el-icon>
                <span>{{ item.className }}</span>
              </el-menu-item>
            </el-sub-menu>
            <!--menu-分组2-END-->

          </el-menu>
        </el-scrollbar>
      </el-col>
      <!--左布局_菜单栏-END-->

      <!--右布局-START-->
      <el-col :span="20">
        <!--菜单树级显示-->
        <el-row class="router_row">
          <router-view/>
        </el-row>
      </el-col>
      <!--右布局-END-->

    </el-row>
  </div>
  <!-- iPad端_我的任务-END-->

  <!-- 移动端_我的任务-START-->
  <div v-if="isMobile" style="width: 100%;height: calc(100vh - 50px)">
    <el-row class="router_row">
      <router-view/>
    </el-row>
    <!--<el-row style="width: 100%;height: 100%">-->
    <!--  &lt;!&ndash;左布局_菜单栏-START&ndash;&gt;-->
    <!--  <el-col :span="4" class="left_menu_col">-->
    <!--    <el-scrollbar :class="sideTheme" class="el_scrollbar" wrap-class="scrollbar-wrapper">-->
    <!--      <el-menu-->
    <!--          :active-text-color="theme"-->
    <!--          :collapse="isCollapse"-->
    <!--          :collapse-transition="false"-->
    <!--          :default-active="activeMenu"-->
    <!--          :unique-opened="true"-->
    <!--          mode="vertical"-->
    <!--          router-->
    <!--          text-color="1F1F1F"-->
    <!--      >-->

    <!--        &lt;!&ndash;menu-分组2-START&ndash;&gt;-->
    <!--        <el-sub-menu :open="openedMenus" :index="'SUMB_MENU_1'">-->
    <!--          <template #title>-->
    <!--              <span @click="onActiveTaskClassMenuItem()">-->
    <!--                <el-icon>-->
    <!--                  <icon-menu/>-->
    <!--                </el-icon>-->
    <!--                <span style="font-size: 12px">班级任务</span>-->
    <!--              </span>-->
    <!--          </template>-->
    <!--          <el-menu-item-->
    <!--              v-for="(item,index) in menuClassList"-->
    <!--              :key="index"-->
    <!--              :index="CLASS_TASK_PATH + item.classId.toString()"-->
    <!--              class="menu-item"-->
    <!--              @click="onActiveTaskClassMenuItem(item)">-->
    <!--            <el-icon>-->
    <!--              <icon-menu/>-->
    <!--            </el-icon>-->
    <!--            <span>{{ item.className }}</span>-->
    <!--          </el-menu-item>-->
    <!--        </el-sub-menu>-->
    <!--        &lt;!&ndash;menu-分组2-END&ndash;&gt;-->

    <!--      </el-menu>-->
    <!--    </el-scrollbar>-->
    <!--  </el-col>-->
    <!--  &lt;!&ndash;左布局_菜单栏-END&ndash;&gt;-->

    <!--  &lt;!&ndash;右布局-START&ndash;&gt;-->
    <!--  <el-col :span="20">-->
    <!--    &lt;!&ndash;菜单树级显示&ndash;&gt;-->
    <!--    <el-row class="router_row">-->
    <!--      <router-view/>-->
    <!--    </el-row>-->
    <!--  </el-col>-->
    <!--  &lt;!&ndash;右布局-END&ndash;&gt;-->

    <!--</el-row>-->
  </div>
  <!-- 移动端_我的任务-END-->

  <!-- 消息-START -->
  <MessageInfo ref="messageInfo"/>
  <!-- 消息-END -->

  <!-- Code-START -->
  <CodeInfo ref="codeInfo"/>
  <!-- Code-END -->

  <!--PC端_关于我们-START-->
  <div v-if="isDesktop && isOpenDialog" style="width: 100%">
    <img src="@/assets/images/visitor/About_us.jpg" style="width: 100%;height: 100vh"/>
  </div>
  <!--PC端_关于我们-END-->

</template>

<script setup>
import Header from "@/layout/student/Header.vue";
import {useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints({
  mobile: 768,    // < 768px 视为移动端
  tablet: 992,   // 768-992 视为平板
  desktop: 1200   // > 992 视为PC
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px



import {onMounted, ref} from 'vue'
import useUserStore from '@/store/modules/user'
import {ElMessageBox} from "element-plus";
import {useRouter} from 'vue-router'
import useArticleInfoStore from "@/store/modules/articleInfo.js";
import MessageInfo from '@/layout/components/messageInfo/index.vue';
import CodeInfo from "@/layout/components/codeInfo/index.vue";
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";
import {
  Menu as IconMenu,
} from '@element-plus/icons-vue'
import useSettingsStore from "@/store/modules/settings.js";
import {getPersonClassList} from "../../../api/teacher/classManage/classInfoController.js";

const settingsStore = useSettingsStore()
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const isCollapse = ref(false);
const classInfoList = ref([]);
const CLASS_TASK_PATH = "/student/myTask/classTask/";
// 设置默认选中的菜单项
const activeMenu = ref(); // 默认选中第一个菜单项
const menuClassList = ref([]);
const isOpenDialog = ref(false);
const messageInfo = ref();
const codeInfo = ref();
const router = useRouter()
const articleInfoStore = useArticleInfoStore();
const openedMenus = ref(['SUMB_MENU_1']);
//任务数量
const userStore = useUserStore()
const mode = ref('top');
const activeKey = ref();
const initLoading = ref(true);
const loading = ref(false);
const messages = ref([]);
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  articleTypeId: ''
});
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
const leftSelectedKeys = ref(['1'])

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
      isOpenDialog.value = false;
      getStuClassInfoList()
      break;
    }
  }
}

function onLogo() {
  isOpenDialog.value = false;
  router.push("/student");
}

/** 页眉下拉菜单 */
function handleCommand(command) {
  switch (command) {
    case "logout": {
      logout();
      break;
    }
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

/** 当前页码 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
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
  leftSelectedKeys.value = []
  isOpenDialog.value = true;
}


/** 点击具体班级任务的menuItem */
function onActiveTaskClassMenuItem(item) {
  if (item) {
    activeMenu.value = CLASS_TASK_PATH + item.classId.toString();
  } else {
    const defaultItem = classInfoList.value[0];
    activeMenu.value = CLASS_TASK_PATH + defaultItem.classId.toString();
  }
  router.push(activeMenu.value)
}
/** 学生获取个人的班级信息 */
function getStuClassInfoList() {
  getPersonClassList().then(res => {
    menuClassList.value = res.rows
    classInfoList.value = res.rows
    if (menuClassList.value.length > 0) {
      onActiveTaskClassMenuItem()
    }
  })
}

onMounted(() => {
  initLoading.value = false;
  getStuClassInfoList()
})
</script>

<style lang="scss" scoped>
.header_menu {
  font-size: 18px;
  line-height: 50px;
  display: flex; /* 启用 Flexbox 布局 */
  align-items: center; /* 让子元素在垂直方向上居中对齐 */
  height: 100%;
}

.left_menu_col {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-top: 2px solid #f1f0f0;
  border-bottom: 2px solid #f1f0f0;
  border-right: 2px solid #f1f0f0;
  overflow-y: auto;
}

//页眉
.header {
  //页眉背景图
  .header_background {
    width: 100%;
    padding-top: 64px;
    //z-index: 1;
  }

  //页眉_顶部栏
  .header_topbar {
    //position: absolute;
    //top: 0;
    //left: 0;
    //right: 0;
    //z-index: 2;
    border-bottom: 2px solid #f1f0f0;

    .header_topbar_row {
      background-color: #FFFFFF;
      opacity: 0.8;
      height: 8vh;
      // 页眉_顶部栏_左侧logo
      .header_topbar_left_logo {
        z-index: 4;
        position: absolute;
        opacity: 1;
        top: 50%; /* 将元素的上边缘定位在父容器的50%位置 */
        transform: translateY(-48%); /* 将元素向上平移自身高度的50%，从而实现垂直居中 */
        left: 2vw;
        height: 100%;
      }
    ;

      // 页眉_顶部栏_右侧_Class Task
      .header_topbar_right_ClassTask {
        //z-index: 4;
        cursor: pointer;
        //color: #4D85D8;
        font-size: 18px;
        position: absolute;
        //opacity: 1;
        //top: 8px;
        right: 6vw;
        width: 285px;
        //width: 385px;
        //width: 440px;
        top: 50%; /* 将元素的上边缘定位在父容器的50%位置 */
        transform: translateY(-50%); /* 将元素向上平移自身高度的50%，从而实现垂直居中 */

        // Class Task图片
        .header_topbar_right_ClassTask_img {
          margin-left: 5px;
          width: 35px;
          height: 35px;
        }
      }
    ;

      // 页眉_顶部栏_右侧_用户头像
      .avatar-container {
        margin-right: 40px;

        .avatar-wrapper {
          margin-top: 5px;
          position: relative;

          .user-avatar {
            cursor: pointer;
            width: 40px;
            height: 40px;
            border-radius: 10px;
          }

          i {
            cursor: pointer;
            position: absolute;
            right: -20px;
            top: 25px;
            font-size: 12px;
          }
        }
      }

      // 页眉_顶部栏_右侧_用户头像_下拉菜单
      .right-menu-item {
        display: inline-block;
        padding: 0 8px;
        height: 100%;
        font-size: 18px;
        color: #5a5e66;
        vertical-align: text-bottom;

        &.hover-effect {
          cursor: pointer;
          transition: background 0.3s;

          &:hover {
            background: rgba(0, 0, 0, 0.025);
          }
        }
      }
    }
  }

  //页眉_搜索栏上方
  .header_topbar_above {
    position: absolute;
    top: 18vh;
    left: 0;
    right: 0;
    z-index: 2;
    //页眉_搜索栏上方_文字
    .header_topbar_above_text {
      color: #FFFFFF;
      font-size: 55px;
      font-weight: bold;
      letter-spacing: 2px;
      text-align: center;
    }
  }

  //页眉_搜索输入框
  .header_topbar_search {
    position: absolute;
    top: 46vh;
    //left: 0;
    right: 7vw;
    z-index: 2;
    //<el-input>输入样式
    .header_topbar_search_input {
      width: 50vw;
      height: 5vh
    }
  }
}

li.ant-list-item {
  padding-left: 0px;
  padding-right: 0px;
}

//加载
.demo-loadmore-list {
  min-height: 350px;
}

.update-log {
  width: 25vw;
}


.avatar-container {
  margin-right: 40px;

  .avatar-wrapper {
    margin-top: 5px;
    position: relative;

    .user-avatar {
      cursor: pointer;
      width: 40px;
      height: 40px;
      border-radius: 10px;
    }

    i {
      cursor: pointer;
      position: absolute;
      right: -20px;
      top: 25px;
      font-size: 12px;
    }
  }
}
</style>

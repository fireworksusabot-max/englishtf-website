<!--【教师】我的空间-->
<template>
  <div style="width: 100%;height: 90vh">

    <!--PC端_布局_START-->
    <el-row v-if="isDesktop" style="width: 100%;height: 100%">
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
            <!--menu-分组1-START-->
            <el-menu-item
                v-for="(item,index) in menuTabs_1"
                :key="index"
                :index="item.menuTypeId"
                class="menu-item"
                @click="onActiveMenuItem(item)">
              <el-icon>
                <icon-menu/>
              </el-icon>
              <span>{{ item.menuTypeName }}</span>
            </el-menu-item>
            <!--menu-分组1-END-->

            <!--menu-分组2-START-->
            <el-sub-menu>
              <template #title>
                <span @click="onActiveTaskClassMenuItem()">
                  <el-icon>
                    <icon-menu/>
                  </el-icon>
                  <!--<span style="font-size: 18px">班级任务</span>-->
                  <span style="font-size: 18px">学习小组任务</span>
                </span>
              </template>
              <el-menu-item
                  v-for="(item,index) in classInfoList"
                  :key="index"
                  :index= "CLASS_TASK_PATH + item.classId.toString()"
                  class="menu-item"
                  @click="onActiveTaskClassMenuItem(item)">
                <el-icon>
                  <icon-menu/>
                </el-icon>
                <span>{{ item.className }}</span>
              </el-menu-item>
            </el-sub-menu>
            <!--menu-分组2-END-->

            <!--menu-分组3-START-->
            <el-menu-item
                v-for="(item,index) in menuTabs_3"
                :key="index"
                :index="item.menuTypeId"
                class="menu-item"
                @click="onActiveMenuItem(item)">
              <el-icon>
                <icon-menu/>
              </el-icon>
              <span>{{ item.menuTypeName }}</span>
            </el-menu-item>
            <!--menu-分组3-END-->
          </el-menu>
        </el-scrollbar>
      </el-col>
      <!--左布局_菜单栏-END-->

      <!--右布局-START-->
      <el-col :span="20">
        <!--菜单树级显示-->
        <el-row>
          <el-col class="tree_menu_title_span">
            <div class="menu-container">
              <el-icon>
                <Fold/>
              </el-icon>
              <span class="menu-item">
                <span @click="resetToDefault"> My Space</span>
                <span v-for="(item, index) in menuTitles" :key="index" class="tree_menu_title"
                      @click="onNavigateTo(item)">
                  <span class="tree_menu_title"> / </span>{{ item.menuTypeName }}
                </span>
              </span>
            </div>
          </el-col>
        </el-row>
        <el-row class="router_row">
          <router-view/>
        </el-row>
      </el-col>
      <!--右布局-END-->

    </el-row>
    <!--PC端_布局_END-->

    <!--iPad端_布局_START-->
    <el-row v-else-if="isTablet" style="width: 100%;height: 100%">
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
            <!--menu-分组1-START-->
            <el-menu-item
                v-for="(item,index) in menuTabs_1"
                :key="index"
                :index="item.menuTypeId"
                class="menu-item"
                @click="onActiveMenuItem(item)">
              <span style="font-size: 16px">{{ item.menuTypeName }}</span>
            </el-menu-item>
            <!--menu-分组1-END-->

            <!--menu-分组2-START-->
            <el-sub-menu>
              <template #title>
                <span @click="onActiveTaskClassMenuItem()">
                  <!--<span style="font-size: 16px">班级任务</span>-->
                  <span style="font-size: 16px">学习小组任务</span>
                </span>
              </template>
              <el-menu-item
                  v-for="(item,index) in classInfoList"
                  :key="index"
                  :index= "CLASS_TASK_PATH + item.classId.toString()"
                  class="menu-item"
                  @click="onActiveTaskClassMenuItem(item)">
                <span style="font-size: 16px">{{ item.className }}</span>
              </el-menu-item>
            </el-sub-menu>
            <!--menu-分组2-END-->

            <!--menu-分组3-START-->
            <el-menu-item
                v-for="(item,index) in menuTabs_3"
                :key="index"
                :index="item.menuTypeId"
                class="menu-item"
                @click="onActiveMenuItem(item)">
              <span style="font-size: 16px">{{ item.menuTypeName }}</span>
            </el-menu-item>
            <!--menu-分组3-END-->
          </el-menu>
        </el-scrollbar>
      </el-col>
      <!--左布局_菜单栏-END-->

      <!--右布局-START-->
      <el-col :span="20">
        <!--菜单树级显示-->
        <el-row>
          <el-col class="tree_menu_title_span">
            <div class="menu-container">
              <el-icon>
                <Fold/>
              </el-icon>
              <span class="menu-item">
                <span @click="resetToDefault" style="font-size: 16px"> My Space</span>
                <span v-for="(item, index) in menuTitles" :key="index" class="tree_menu_title"
                      @click="onNavigateTo(item)">
                  <span class="tree_menu_title" style="font-size: 16px"> / </span>{{ item.menuTypeName }}
                </span>
              </span>
            </div>
          </el-col>
        </el-row>
        <el-row class="router_row">
          <router-view/>
        </el-row>
      </el-col>
      <!--右布局-END-->
    </el-row>
    <!--iPad端_布局_END-->

    <!--移动端_布局_START-->
    <el-row v-else style="width: 100%;height: 100%;background-color: #FFFFFF">
      <el-col :span="24">
        <router-view />
      </el-col>
    </el-row>
    <!--<el-row v-else style="width: 100%;height: 100%;background-color: #FFFFFF">-->
    <!--  <el-col :span="24">-->
    <!--      <el-row>-->
    <!--        <el-col :span="24" style="height: 30px; display: flex; align-items: center; ">-->
    <!--          <span style="color: #409EFF;padding-left:2vw;font-size:12px;font-weight: bold" @click="onMobileMySpace">My Space</span>-->
    <!--          <span style="margin-left: 4px">></span>-->
    <!--          <span style="margin-left: 4px;font-size:12px;">{{activateMobileMenuTitle}}</span>-->
    <!--        </el-col>-->
    <!--      </el-row>-->
    <!--      <el-divider style="margin: 4px 0 8px 0"/>-->
    <!--      <el-row v-if="isShowMobileMenu" v-for="row in Math.ceil(mobileMenuList.length/3)" :key="row"-->
    <!--              style="height: 16vh;">-->
    <!--        <el-col v-for="col in 3" :span="8" :key="col"-->
    <!--                @click="onClickMobileMenu(mobileMenuList[(row-1)*3 + (col-1)].menuTypePath,mobileMenuList[(row-1)*3 + (col-1)].menuTypeName)"-->
    <!--                style="display: flex; flex-direction: column; align-items: center; justify-content: center;">-->
    <!--          <template v-if="(row-1)*3 + (col-1) < mobileMenuList.length">-->
    <!--            <el-row>-->
    <!--              <el-icon :size="28"><component :is="mobileMenuList[(row-1)*3 + (col-1)].menuIcon" />-->
    <!--              </el-icon></el-row>-->
    <!--            <el-row style="margin-top: 2vh">-->
    <!--              <span style="font-size: 14px">{{ mobileMenuList[(row-1)*3 + (col-1)].menuTypeName }}</span>-->
    <!--            </el-row>-->
    <!--          </template>-->
    <!--        </el-col>-->
    <!--      </el-row>-->
    <!--      <el-row v-if="!isShowMobileMenu">-->
    <!--        <router-view/>-->
    <!--      </el-row>-->

    <!--    &lt;!&ndash;<el-row v-if="isShowMobileMenu">&ndash;&gt;-->
    <!--    &lt;!&ndash;  <router-view/>&ndash;&gt;-->
    <!--    &lt;!&ndash;</el-row>&ndash;&gt;-->
    <!--  </el-col>-->
    <!--</el-row>-->
    <!--移动端_布局_END-->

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


import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import useNewsListStore from '@/store/modules/newsList.js';
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
} from '@element-plus/icons-vue'
import {getBugArticleList, listType} from "@/api/bug/bugType.js";
import {useRouter} from 'vue-router'
import useTeacherSpaceMenuStore from "../../../store/modules/teacherSpaceMenu.js";
import {getClassInfoListByUserId} from "../../../api/teacher/classManage/classInfoController.js";
import { User, Collection, EditPen, Promotion, Connection } from '@element-plus/icons-vue';
const mobileMenuList = ref([
  {
menuTypeId: '0',
    // menuTypeName: "班组管理",
    menuTypeName: "学习小组管理",
    menuIcon: User,
    menuTypePath: "/teacher/mySpace/classGroupManage",
  },
  {
    menuTypeId: '1',
    menuTypeName: "我的收藏",
    menuIcon: Collection,
    menuTypePath: "/teacher/mySpace/myCollect"
  },
  {
    menuTypeId: '2',
    menuTypeName: "任务草稿",
    menuIcon: EditPen,
    menuTypePath: "/teacher/mySpace/taskDraftManage"
  },
  {
    menuTypeId: '3',
    // menuTypeName: "班级任务",
    menuTypeName: "学习小组任务",
    menuIcon: EditPen,
    menuTypePath: CLASS_TASK_PATH
  },
  {
    menuTypeId: '4',
    menuTypeName: "个人信息",
    menuIcon: Promotion,
    menuTypePath: "/teacher/mySpace/personInfo"
  },
  {
    menuTypeId: '5',
    menuTypeName: "被邀请码",
    menuIcon: Connection,
    menuTypePath: "/teacher/mySpace/invitedCode"
  },
])
const newsListStore = useNewsListStore()
const router = useRouter();
const route = useRoute();
const appStore = useAppStore()
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()
const sidebarRouters = computed(() => permissionStore.sidebarRouters);
const showLogo = computed(() => settingsStore.sidebarLogo);
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const isCollapse = ref(false);
const defaultMenuTitle = ref('')
const teacherSpaceMenuStore = useTeacherSpaceMenuStore();
const classInfoList = ref([]);
const CLASS_TASK_PATH = "/teacher/mySpace/classTask/";
// 获取当前菜单列表
const {menuTitles} = toRefs(teacherSpaceMenuStore);
// 菜单列表
// 默认菜单
const menuTabs = ref([
  {
    menuTypeId: '0',
    // menuTypeName: "班组管理",
    menuTypeName: "学习小组管理",
    menuTypePath: "/teacher/mySpace/classGroupManage",
  },
  {
    menuTypeId: '1',
    menuTypeName: "我的收藏",
    menuTypePath: "/teacher/mySpace/myCollect"
  },
  {
    menuTypeId: '2',
    menuTypeName: "任务草稿",
    menuTypePath: "/teacher/mySpace/taskDraftManage"
  },
  {
    menuTypeId: '3',
    menuTypeName: "个人信息",
    menuTypePath: "/teacher/mySpace/personInfo"
  },
  {
    menuTypeId: '4',
    menuTypeName: "被邀请码",
    menuTypePath: "/teacher/mySpace/invitedCode"
  }
]);
const menuTabs_1 = ref([
  {
    menuTypeId: '0',
    // menuTypeName: "班组管理",
    menuTypeName: "学习小组管理",
    menuTypePath: "/teacher/mySpace/classGroupManage",
  },
  {
    menuTypeId: '1',
    menuTypeName: "我的收藏",
    menuTypePath: "/teacher/mySpace/myCollect"
  },
  {
    menuTypeId: '2',
    menuTypeName: "任务草稿",
    menuTypePath: "/teacher/mySpace/taskDraftManage"
  },
]);
const menuTabs_2 = ref([
  {
    menuTypeId: '1',
    menuTypeName: "八年级1班",
    menuTypePath: "/teacher/mySpace/classTask"
  },
  {
    menuTypeId: '2',
    menuTypeName: "八年级2班",
    menuTypePath: "/teacher/mySpace/classTask"
  },
  {
    menuTypeId: '3',
    menuTypeName: "八年级3班",
    menuTypePath: "/teacher/mySpace/classTask"
  }
]);
const menuTabs_3 = ref([
  {
    menuTypeId: '3',
    menuTypeName: "个人信息",
    menuTypePath: "/teacher/mySpace/personInfo"
  },
  {
    menuTypeId: '4',
    menuTypeName: "被邀请码",
    menuTypePath: "/teacher/mySpace/invitedCode"
  }
]);
// 设置默认选中的菜单项
const activeMenu = ref(menuTabs.value[0].menuTypePath); // 默认选中第一个菜单项
// 选中的menu
const activateMobileMenuTitle = ref('')
const isShowMobileMenu = ref(true)
/** 移动端点击具体的menu */
function onClickMobileMenu(path, title) {
  activateMobileMenuTitle.value = title
  isShowMobileMenu.value = false
  if (path === CLASS_TASK_PATH && classInfoList.value.length > 0) {
      path = CLASS_TASK_PATH + classInfoList.value[0].classId.toString()
  }
  router.push(path)
}

function onMobileMySpace() {
  isShowMobileMenu.value = true
  activateMobileMenuTitle.value = ''
  router.push('/teacher/mySpace')
}
// 点击具体的menuItem
function onActiveMenuItem(menuItem) {
  const activeItem = menuTabs.value.find(item => item.menuTypePath === menuItem.menuTypePath); // 找到对应的菜单项
  // 活动菜单项
  if (activeItem) {
    activeMenu.value = menuItem.menuTypeId;  // 更新激活的菜单项路径
    router.push(menuItem.menuTypePath)
    // 替换最后一个对象
    teacherSpaceMenuStore.replaceMenuTitleLastItem(activeItem);
  }
}

// 点击具体班级任务的menuItem
function onActiveTaskClassMenuItem(item) {
  if (item) {
    activeMenu.value = CLASS_TASK_PATH + item.classId.toString();
  } else {
    const defaultItem = classInfoList.value[0];
    activeMenu.value = CLASS_TASK_PATH + defaultItem.classId.toString();
  }
  router.push(activeMenu.value)
  const activeItem = ref({
    menuTypeId: item? item.classId: classInfoList.value[0].classId,
    // menuTypeName: item? ("班级任务 / "+item.className) : ("班级任务 / "+classInfoList.value[0].className),
    menuTypeName: item? ("学习小组任务 / "+item.className) : ("学习小组任务 / "+classInfoList.value[0].className),
    menuTypePath: activeMenu.value,
  })
  teacherSpaceMenuStore.replaceMenuTitleLastItem(activeItem.value);
}

//文章类型菜单列表请求参数
const reqParam = ref({
  "articleType": "",
  "articleTypeUrl": "",
  "bugArticleTypeId": "",
  "bugArticleTypeName": "",
  "isDelete": 0,
})
const defaultPath = "/teacher/mySpace/classGroupManage";
const itemList = ref([])

function getItemList(req) {
  getBugArticleList(req).then(res => {
    itemList.value = res.data.rows
  })
}

/**
 * menu树的item跳转事件
 * @param item
 */
function onNavigateTo(item) {
  const index = menuTitles.value.findIndex(menu => menu.menuTypeId === item.menuTypeId);
  if (index === -1) {
    teacherSpaceMenuStore.pushMenuTitleLastItem(item);  // 将菜单项添加到菜单路径中
  } else {
    teacherSpaceMenuStore.updateMenuTitleItem(index + 1);  // 更新路径
  }
  router.push(item.menuTypePath)
}

/** 获取个人班级列表 */
function getClassList() {
  getClassInfoListByUserId().then(res => {
    classInfoList.value = res.data
  })
}

// 重置菜单路径到默认
function resetToDefault() {
  teacherSpaceMenuStore.cleanMenuTitles();  // 清空菜单路径
  activeMenu.value = menuTabs.value[0].menuTypePath;  // 更新激活的菜单项路径
  teacherSpaceMenuStore.replaceMenuTitleLastItem(menuTabs.value[0]);
  router.push("/teacher/mySpace/classGroupManage")
}

onMounted(async () => {
  // 执行数据加载
  await getClassList()
  await getItemList(reqParam.value)

  // 检查路由并决定是否跳转
  if (route.path === '') {
    defaultMenuTitle.value = menuTabs.value[0]
    teacherSpaceMenuStore.replaceMenuTitleLastItem(menuTabs.value[0])
    router.push("/teacher/mySpace/classGroupManage")
  }
})
</script>
<style lang='scss' scoped>
.left_menu_col {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
}

.el_scrollbar {
  width: 100%;
  border-top: 1px solid #e3e3e3;
  border-right: 1px solid #e3e3e3;
}

.menu-item {
  font-size: 18px;
}


.tree_menu_title_span {
  border-bottom: 1px solid #d3d3d3; /* 设置灰色底边框 */
  padding: 10px;
  display: flex; /* 使用 flexbox 使内容在同一行 */
  align-items: center; /* 垂直居中对齐 */
  //margin-bottom: 5px;

  .menu-container {
    display: flex; /* 使用 flexbox 布局 */
    align-items: center; /* 垂直居中对齐 */
  }

  .el-icon {
    height: auto; /* 设置为自动，以保持图标的原始尺寸 */
    margin-right: 5px; /* 添加右边距以分隔图标与文本 */
  }

  .menu-item {
    font-size: 16px; /* 设置字体大小 */
    cursor: pointer;
  }

  .tree_menu_title {
    color: #595959; /* 深灰色 */
  }
}

.router_row {
  //padding: 10px;
}
</style>

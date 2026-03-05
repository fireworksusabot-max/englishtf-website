<template>
  <!--菜单栏-->
  <el-row style="width: 100%;height: 100%">
    <el-col :span="4" style="display: flex">
      <el-scrollbar  class="el_scrollbar" :class="sideTheme" wrap-class="scrollbar-wrapper">
        <el-menu
            :default-active="activeMenu"
            :collapse="isCollapse"
            text-color="1F1F1F"
            :unique-opened="true"
            :active-text-color="theme"
            :collapse-transition="false"
            mode="vertical"
            router
        >
          <el-menu-item index="/root/articleManageModule/articleTypeManage">
            <el-icon><icon-menu /></el-icon>
            <span>文章类型管理</span>
          </el-menu-item>
          <el-menu-item index="/root/articleManageModule/articleInfoManage">
            <el-icon><icon-menu /></el-icon>
            <span>文章信息管理</span>
          </el-menu-item>
          <el-menu-item index="/root/articleManageModule/translateArticleManage">
            <el-icon><icon-menu /></el-icon>
            <span>文章概述管理</span>
          </el-menu-item>
        </el-menu>
      </el-scrollbar>
    </el-col>
    <el-col :span="20">
      <router-view/>
    </el-col>
  </el-row>
</template>

<script setup>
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
import { useRouter } from 'vue-router'

const newsListStore = useNewsListStore()
const router = useRouter();
const route = useRoute();
const appStore = useAppStore()
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()

const sidebarRouters =  computed(() => permissionStore.sidebarRouters);
const showLogo = computed(() => settingsStore.sidebarLogo);
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
// const isCollapse = computed(() => !appStore.sidebar.opened);
const isCollapse = ref(false)
//文章类型菜单列表请求参数
const reqParam = ref({
  "articleType": "",
  "articleTypeUrl": "",
  "bugArticleTypeId": "",
  "bugArticleTypeName": "",
  "isDelete": 0,
})
const itemList = ref([])
const activeMenu = computed(() => {
  const { meta, path } = route;
  // if set path, the sidebar will highlight the path you set
  if (meta.activeMenu) {
    return meta.activeMenu;
  }
  return path;
})

function getItemList(req) {
  getBugArticleList(req).then(res=>{
    itemList.value = res.data.rows
    // console.log(res.data.rows[0].articleType)
    // console.log(res.data.rows[0].bugArticleTypeName)
  })
}
// 跳转菜单items
function onChangeItem(articleType){
  // router.push({ name:"SmithsonianmagList", query: { 'articleType': articleType }})
  newsListStore.setArticleType(articleType)
  router.push('/root/SmithsonianmagList')
}
onMounted(()=>{
  router.push("/root/articleManageModule/articleTypeManage")
  getItemList(reqParam.value)
})
</script>
<style scoped>
.el_scrollbar {
  width: 100%;
  border-top: 1px solid #e3e3e3;
  border-right: 1px solid #e3e3e3;
}
</style>

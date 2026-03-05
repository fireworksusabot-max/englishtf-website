<template>
  <!--菜单栏-->
  <el-row style="width: 100%;height: 100%">
    <el-col :span="4" style="display: flex">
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
          <!--爬虫类型-START-->
          <el-menu-item index="/root/bugType">
            <el-icon>
              <icon-menu/>
            </el-icon>
            <span>爬虫类型</span>
          </el-menu-item>
          <!--爬虫类型—END-->

          <!--爬虫列表-START-->
          <el-sub-menu index="/root/bugList">
            <template #title>
              <el-icon>
                <location/>
              </el-icon>
              <span>爬虫列表</span>
            </template>
            <!--爬虫列表里面的item-START-->
            <el-menu-item v-for="(item,index) in itemList"
                          :key="item.articleType"
                          :index="item.articleType"
                          :class="{ 'is-active': selectedArticleType === item.articleType }"
                          @click="onChangeItem(item.articleType)">
              {{ item.bugArticleTypeName }}
            </el-menu-item>
            <!--爬虫列表里面的item-END-->
          </el-sub-menu>
          <!--爬虫列表-END-->

          <!--<el-sub-menu index="/admin/bugInfo">-->
          <!--  <template #title>-->
          <!--    <el-icon><location /></el-icon>-->
          <!--    <span>爬虫详情</span>-->
          <!--  </template>-->
          <!--  <el-sub-menu index="1-4">-->
          <!--    <template #title>Smithson</template>-->
          <!--    <el-menu-item index="1-4-1">history</el-menu-item>-->
          <!--    <el-menu-item index="1-4-1">history</el-menu-item>-->
          <!--  </el-sub-menu>-->
          <!--</el-sub-menu>-->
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
import {useRouter} from 'vue-router'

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
// const isCollapse = computed(() => !appStore.sidebar.opened);
const isCollapse = ref(false)
//文章类型菜单列表请求参数
const reqParam = ref({
  "articleType": "",
  "articleTypeUrl": "",
  "bugArticleTypeId": "",
  "bugArticleTypeName": "",
  "isDelete": 0,
});
const selectedArticleType = ref(null);
const itemList = ref([])
const activeMenu = computed(() => {
  const {meta, path} = route;
  // if set path, the sidebar will highlight the path you set
  if (meta.activeMenu) {
    return meta.activeMenu;
  }
  return path;
})

function getItemList(req) {
  getBugArticleList(req).then(res => {
    itemList.value = res.data.rows
    if (itemList.value.length > 0) {
      selectedArticleType.value = itemList.value[0].articleType;
    }
    // console.log(res.data.rows[0].articleType)
    // console.log(res.data.rows[0].bugArticleTypeName)
  })
}

// 跳转菜单items
function onChangeItem(articleType) {
  // router.push({ name:"SmithsonianmagList", query: { 'articleType': articleType }})
  selectedArticleType.value = articleType;
  // console.log(articleType)
  newsListStore.setArticleType(articleType)
  router.push({ path: '/root/SmithsonianmagList', query: { articleType } });
}

onMounted(() => {
  router.push("/root/bugType")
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

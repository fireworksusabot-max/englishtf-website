<template>
  <!--PC端_菜单栏_START-->
  <el-row v-if="isDesktop" style="width: 100%;height: 100%;">
    <el-col :span="4" style="display: flex;max-height: 58vh;">
      <el-scrollbar :class="sideTheme" class="el_scrollbar" wrap-class="scrollbar-wrapper">
        <el-menu
            style="margin-left: 2vw"
            :active-text-color="theme"
            :collapse="isCollapse"
            :collapse-transition="false"
            :default-active="activeMenu"
            :unique-opened="true"
            mode="vertical"
            router
            text-color="1F1F1F"
        >
          <el-menu-item @click="onCreateFiles">
            <el-icon><img src="@/assets/images/student/icon/add.png" style="width: 20px"></el-icon>
            <span>Create Files</span>
          </el-menu-item>
          <el-divider style="padding: 0;margin: 0"/>
          <el-menu-item v-for="(item,index) in collectFiles" :key="item.collectArticleFileGroupId"
                        @click="onClickItem(item)">
            <el-icon><img src="@/assets/images/student/icon/collect_file.png" style="width: 25px"></el-icon>
            <span>{{ item.collectArticleFileGroupName }}</span>
              <el-dropdown style="margin: 0 0 0 auto">
              <span class="el-dropdown-link">
                <el-icon class="el-icon--right">
                  <More color="#606266"/>
                </el-icon>
              </span>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item v-for="(value,index) in dropdownitemList" @click="onClickDropdownItem(value.label,item.collectArticleFileGroupId)">
                      {{value.label}}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
          </el-menu-item>
        </el-menu>
      </el-scrollbar>
    </el-col>
    <el-col :span="20" style="display: flex;max-height: 58vh;overflow: auto;">
      <ArticleCollectionView v-if="collectArticleFileGroupId"
                             :collectArticleFileGroupIdValue="collectArticleFileGroupId"/>
    </el-col>
  </el-row>
  <!--PC端_菜单栏_END-->

  <!--iPad端_菜单栏_START-->
  <el-row v-if="isTablet" style="width: 100%;height: 100%;">
    <el-col :span="6" style="display: flex;max-height: 58vh;">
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
          <el-menu-item @click="onCreateFiles">
            <el-icon><img src="@/assets/images/student/icon/add.png" style="width: 20px"></el-icon>
            <span>Create Files</span>
          </el-menu-item>
          <el-divider style="padding: 0;margin: 0"/>
          <el-menu-item v-for="(item,index) in collectFiles" :key="item.collectArticleFileGroupId"
                        @click="onClickItem(item)">
            <el-icon><img src="@/assets/images/student/icon/collect_file.png" style="width: 25px"></el-icon>
            <span>{{ item.collectArticleFileGroupName }}</span>
            <el-dropdown style="margin: 0 0 0 auto">
              <span class="el-dropdown-link">
                <el-icon class="el-icon--right">
                  <More color="#606266"/>
                </el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item v-for="(value,index) in dropdownitemList" @click="onClickDropdownItem(value.label,item.collectArticleFileGroupId)">
                    {{value.label}}
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </el-menu-item>
        </el-menu>
      </el-scrollbar>
    </el-col>
    <el-col :span="18" style="display: flex;max-height: 58vh;overflow: auto;">
      <ArticleCollectionView v-if="collectArticleFileGroupId"
                             :collectArticleFileGroupIdValue="collectArticleFileGroupId"/>
    </el-col>
  </el-row>
  <!--iPad端_菜单栏_END-->

  <!--移动端_菜单栏_START-->
  <el-row v-if="isMobile" style="width: 100%;height: 100%;">
    <el-col :spam="24">
      <el-row>
        <el-col :span="24" style="height: 8vh; ">
          <el-scrollbar :class="sideTheme" class="el_scrollbar" wrap-class="scrollbar-wrapper">
            <el-menu
            :active-text-color="theme"
            :collapse="isCollapse"
            :collapse-transition="false"
            :default-active="activeMenu"
            :unique-opened="true"
            mode="horizontal"
            router
            text-color="#1F1F1F"
            class="horizontal-menu"
        >
        <el-menu-item @click="onCreateFiles" class="menu-item-custom">
          <el-icon><img src="@/assets/images/student/icon/add.png" style="width: 16px"></el-icon>
          <span style="font-size: 14px">Create Files</span>
        </el-menu-item>

        <el-divider direction="vertical" style="height: 6vh"/>

        <el-menu-item
            v-for="(item,index) in collectFiles"
            :key="item.collectArticleFileGroupId"
            @click="onClickItem(item)"
            class="menu-item-custom"
        >
          <el-icon><img src="@/assets/images/student/icon/collect_file.png" style="width: 16px"></el-icon>
          <span>{{ item.collectArticleFileGroupName }}</span>
          <el-dropdown style="margin-left: 4px">
            <span class="el-dropdown-link">
              <el-icon class="el-icon--right">
                <More color="#606266"/>
              </el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                    v-for="(value,index) in dropdownitemList"
                    @click="onClickDropdownItem(value.label,item.collectArticleFileGroupId)"
                >
                  {{value.label}}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </el-menu-item>
        </el-menu>
          </el-scrollbar>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24" style="display: flex;max-height: 58vh;overflow: auto;">
          <ArticleCollectionView v-if="collectArticleFileGroupId"
                                 :collectArticleFileGroupIdValue="collectArticleFileGroupId"/>
        </el-col>
      </el-row>
    </el-col>
  </el-row>


  <!--<el-row v-if="isMobile" style="width: 100%;height: 100%;">-->
  <!--  <el-col :span="7" style="display: flex;max-height: 58vh;">-->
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
  <!--        <el-menu-item @click="onCreateFiles">-->
  <!--          <el-icon><img src="@/assets/images/student/icon/add.png" style="width: 20px"></el-icon>-->
  <!--          <span>Create Files</span>-->
  <!--        </el-menu-item>-->
  <!--        <el-divider style="padding: 0;margin: 0"/>-->
  <!--        <el-menu-item v-for="(item,index) in collectFiles" :key="item.collectArticleFileGroupId"-->
  <!--                      @click="onClickItem(item)">-->
  <!--          <el-icon><img src="@/assets/images/student/icon/collect_file.png" style="width: 25px"></el-icon>-->
  <!--          <span>{{ item.collectArticleFileGroupName }}</span>-->
  <!--          <el-dropdown style="margin: 0 0 0 auto">-->
  <!--            <span class="el-dropdown-link">-->
  <!--              <el-icon class="el-icon&#45;&#45;right">-->
  <!--                <More color="#606266"/>-->
  <!--              </el-icon>-->
  <!--            </span>-->
  <!--            <template #dropdown>-->
  <!--              <el-dropdown-menu>-->
  <!--                <el-dropdown-item v-for="(value,index) in dropdownitemList" @click="onClickDropdownItem(value.label,item.collectArticleFileGroupId)">-->
  <!--                  {{value.label}}-->
  <!--                </el-dropdown-item>-->
  <!--              </el-dropdown-menu>-->
  <!--            </template>-->
  <!--          </el-dropdown>-->
  <!--        </el-menu-item>-->
  <!--      </el-menu>-->
  <!--    </el-scrollbar>-->
  <!--  </el-col>-->
  <!--  <el-col :span="17" style="display: flex;max-height: 58vh;overflow: auto;">-->
  <!--    <ArticleCollectionView v-if="collectArticleFileGroupId"-->
  <!--                           :collectArticleFileGroupIdValue="collectArticleFileGroupId"/>-->
  <!--  </el-col>-->
  <!--</el-row>-->
  <!--移动端_菜单栏_END-->

  <!-- 创建收藏夹 -->
  <el-dialog v-model="isCreateCollectFile" :title="title" :width="isDesktop? '40vw': (isTablet? '60vw':'98vw')" append-to-body @close="onCreateCollectFileClose">
    <div v-if="title === dialogTitleEnum.DELETE">
      <span>Are you sure you want to delete the folder named </span><span style="color: red">{{NewFileTitle}}&nbsp;</span><span>?</span>
    </div>
    <div v-else>
      <h3>Title</h3>
      <el-input v-model="NewFileTitle" placeholder="Please input title" size="large"></el-input>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="title === dialogTitleEnum.DELETE" type="primary" @click="onCreateCollectFileSave(title)">Sure</el-button>
        <el-button v-else type="primary" @click="onCreateCollectFileSave(title)">Save</el-button>
        <el-button @click="onCreateCollectFileClose">Close</el-button>
      </div>
    </template>
  </el-dialog>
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



import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import {More} from '@element-plus/icons-vue'
import {getBugArticleList, listType} from "@/api/bug/bugType.js";
import {useRouter} from 'vue-router'
import {ElMessage} from "element-plus";
import {
  addCollectArticleFileGroup,
  getCollectArticleFileGroup, getCollectArticleGroupById, removeCollectArticleFileGroup
} from "../../../api/collect/collectArticle/collectArticleGroupController.js";
import ArticleCollectionView from '@/views/student/collection/ArticleCollection.vue';

const collectFiles = ref([]);
const router = useRouter();
const route = useRoute();
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()
const sidebarRouters = computed(() => permissionStore.sidebarRouters);
const showLogo = computed(() => settingsStore.sidebarLogo);
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const isCollapse = ref(false)
//文章类型菜单列表请求参数
const reqParam = ref({
  "articleType": "",
  "articleTypeUrl": "",
  "bugArticleTypeId": "",
  "bugArticleTypeName": "",
  "isDelete": 0,
})
const itemList = ref([]);
const title = ref("Favorites folder information");
const isCreateCollectFile = ref(false);
const NewFileTitle = ref('');               // 新建收藏夹名称
const collectArticleFileGroupId = ref('');  // 收藏夹分组id
const dropdownitemList = ref([
    {label:'edit'},
    {label:'delete'},
]);
const dialogTitleEnum = {
  CREATE: 'Create favorites folder information',
  EDIT: 'Edit favorites folder information',
  DELETE: 'Delete favorites folder information',
};
const activeMenu = computed(() => {
  const {meta, path} = route;
  // if set path, the sidebar will highlight the path you set
  if (meta.activeMenu) {
    return meta.activeMenu;
  }
  return path;
})

/** 点击下拉菜单事件 */
function onClickDropdownItem(label,collectArticleFileGroupId) {
    switch (label) {
      case 'edit':
        editItem(collectArticleFileGroupId);
        break;
      case 'delete':
        deleteItem(collectArticleFileGroupId);
        break;
    }
}
/** 通过groupId获取收藏夹名称 */
function getCollectArticleGroupNameGroupById(collectArticleFileGroupId) {
  getCollectArticleGroupById(collectArticleFileGroupId).then(res=>{
    if (res.code === 200) {
      NewFileTitle.value = res.data.collectArticleFileGroupName;
    }
  })
}
/** 创建新的收藏文件夹 */
function onCreateFiles() {
  title.value = dialogTitleEnum.CREATE;
  isCreateCollectFile.value = true;
}

/** 下拉菜单编辑事件 */
function editItem(collectArticleFileGroupId) {
  title.value = dialogTitleEnum.EDIT;
  isCreateCollectFile.value = true;
  getCollectArticleGroupNameGroupById(collectArticleFileGroupId);
}

/** 下拉菜单删除事件 */
function deleteItem(collectArticleFileGroupId) {
  title.value = dialogTitleEnum.DELETE;
  getCollectArticleGroupNameGroupById(collectArticleFileGroupId);
  isCreateCollectFile.value = true;
}

/** 获取菜单Item列表 */
function getItemList(req) {
  getBugArticleList(req).then(res => {
    if (res.code === 200) {
      itemList.value = res.data.rows
    }
  })
}
/** 获取收藏夹列表 */
function getCollectFileList() {
  getCollectArticleFileGroup(null).then(res => {
    if (res.code === 200) {
      collectFiles.value = res.data;
      collectArticleFileGroupId.value = res.data[0].collectArticleFileGroupId
    }
  })
}

/** 新建收藏夹取消事件 */
function onCreateCollectFileClose() {
  getCollectFileList();
  NewFileTitle.value = '';
  isCreateCollectFile.value = false;
}


/** 新建收藏夹 */
function onCreateCollectFile() {
  let req = {
    collectArticleFileGroupName: NewFileTitle.value
  }
  addCollectArticleFileGroup(req).then(res => {
    if (res.code === 200) {
      ElMessage.success('New favorites is created successfully.');
      onCreateCollectFileClose();
    } else {
      ElMessage.error(res.msg);
    }
  })
}
/** 修改收藏夹 */
function onEditCollectFile() {
  let req = {
    collectArticleFileGroupId: collectArticleFileGroupId.value,
    collectArticleFileGroupName: NewFileTitle.value
  }
  editCollectArticleFileGroup(req).then(res=>{
    if (res.code === 200) {
      ElMessage.success(res.msg);
      onCreateCollectFileClose();
    } else{
      ElMessage.error(res.msg);
    }
  })

}
/** 删除收藏夹 */
function deleteCollectFile() {
  removeCollectArticleFileGroup(collectArticleFileGroupId.value).then(res=>{
    if (res.code === 200) {
      ElMessage.success(res.msg);
      onCreateCollectFileClose();
    } else{
      ElMessage.error(res.msg);
    }
  })
}

/** 保存事件 */
function onCreateCollectFileSave(titleValue) {
  switch (titleValue) {
    case dialogTitleEnum.CREATE:
      onCreateCollectFile();
      break;
      case dialogTitleEnum.EDIT:
        onEditCollectFile();
        break;
        case dialogTitleEnum.DELETE:
          deleteCollectFile();
          break;

  }
}




/** 点击item */
function onClickItem(item) {
  // console.log("item", item)
  // console.log("item", item.collectArticleFileGroupId)
  // console.log("item", item.collectArticleFileGroupName)
  collectArticleFileGroupId.value = item.collectArticleFileGroupId
}

onMounted(() => {
  getCollectFileList();
  getItemList(reqParam.value)
})
</script>
<style lang="scss" scoped>
/* 水平菜单样式 */
.horizontal-menu {
  display: flex;
  white-space: nowrap; /* 防止换行 */
  height: auto; /* 自动高度 */
  border-bottom: none !important; /* 移除默认底部边框 */
}

/* 菜单项样式 */
.menu-item-custom {
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 15px;
}

/* 垂直分隔线样式 */
.el-divider--vertical {
  margin: 0 4px;
  height: 1.5em;
}

.el_scrollbar {
  width: 100%;
  min-height: 58vh;
  border-top: 1px solid #e3e3e3;
  border-right: 1px solid #e3e3e3;
  @media (max-width: 992px) {

  }

  @media (max-width: 768px) {
    min-height: 0;
    height: 8vh;
    border-bottom: 2px #999999;
    padding: 0;
  }
}

</style>

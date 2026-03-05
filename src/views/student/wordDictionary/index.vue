<template>
  <!--PC端_菜单栏_START-->
  <el-row v-if="isDesktop" style="width: 100%;height: 100%;">
    <el-col :span="4" style="display: flex;max-height: 58vh;">
      <el-scrollbar :class="sideTheme" class="el_scrollbar" wrap-class="scrollbar-wrapper">
        <el-menu
            :active-text-color="theme"
            :collapse="isCollapse"
            :collapse-transition="false"
            :default-active="activeMenu"
            :unique-opened="true"
            mode="vertical"
            style="margin-left: 2vw"
            text-color="1F1F1F"
        >
          <el-menu-item @click="onCreatePersonDictionary">
            <el-icon><img src="@/assets/images/student/icon/add.png" style="width: 20px"></el-icon>
            <span>创建个人词库</span>
          </el-menu-item>

          <el-divider style="padding: 0;margin: 0"/>

          <!-- 循环 dictionaryList 来显示每种词库类型 -->
          <el-sub-menu v-for="(item, index) in dictionaryList" :key="index" :index="index.toString()">
            <template #title>
              <el-icon><img src="@/assets/images/student/icon/collect_file.png" style="width: 25px"></el-icon>
              <span v-if="item.libraryType === LibraryTypeEnum.SYSTEM">System Vocabulary Collections</span>
              <span v-if="item.libraryType === LibraryTypeEnum.PERSONAL">Personal Vocabulary Collections</span>
              <span v-if="item.libraryType === LibraryTypeEnum.CLASS">班级词库</span>
            </template>

            <el-menu-item v-for="(library, libraryId) in item.libraryList"
                          :key="library.libraryId"
                          :index="library.libraryId"
                          :title="library.libraryName"
                          @click="onClickItem(library, item.libraryType)">
              <span>{{ library.libraryName }}</span>
              <!--编辑下拉框-START-->
              <el-dropdown style="margin: 0 0 0 auto" v-if="library.isEdit === true">
                <span class="el-dropdown-link">
                  <el-icon class="el-icon--right">
                    <More color="#606266"/>
                  </el-icon>
                </span>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item v-for="(value,index) in dropdownitemList"
                                      @click="onClickDropdownItem(value.label,library.libraryId)">
                      {{ value.label }}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
              <!--编辑下拉框-END-->
            </el-menu-item>
          </el-sub-menu>

        </el-menu>
      </el-scrollbar>
    </el-col>
    <!--<el-col :span="20" style="display: flex;max-height: 58vh;overflow: auto;">-->
    <el-col :span="20" style="max-height: 52vh">
      <SysWordCollection v-if="collectLibraryObj.collectLibraryType===LibraryTypeEnum.SYSTEM" :collectLibraryIdValue="collectLibraryObj.collectLibraryId"/>
      <PersonWordTable v-else-if="collectLibraryObj.collectLibraryType===LibraryTypeEnum.PERSONAL" :collectLibraryIdValue="collectLibraryObj.collectLibraryId"/>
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
            text-color="1F1F1F"
        >
          <el-menu-item @click="onCreatePersonDictionary">
            <el-icon><img src="@/assets/images/student/icon/add.png" style="width: 20px"></el-icon>
            <span>创建个人词库</span>
          </el-menu-item>

          <el-divider style="padding: 0;margin: 0"/>

          <!-- 循环 dictionaryList 来显示每种词库类型 -->
          <el-sub-menu v-for="(item, index) in dictionaryList" :key="index" :index="index.toString()">
            <template #title>
              <el-icon><img src="@/assets/images/student/icon/collect_file.png" style="width: 25px"></el-icon>
              <span v-if="item.libraryType === LibraryTypeEnum.SYSTEM">System Vocabulary Collections</span>
              <span v-if="item.libraryType === LibraryTypeEnum.PERSONAL">Personal Vocabulary Collections</span>
              <span v-if="item.libraryType === LibraryTypeEnum.CLASS">班级词库</span>
            </template>

            <el-menu-item v-for="(library, libraryId) in item.libraryList"
                          :key="library.libraryId"
                          :index="library.libraryId"
                          :title="library.libraryName"
                          @click="onClickItem(library, item.libraryType)">
              <span>{{ library.libraryName }}</span>
              <!--编辑下拉框-START-->
              <el-dropdown style="margin: 0 0 0 auto" v-if="library.isEdit === true">
                <span class="el-dropdown-link">
                  <el-icon class="el-icon--right">
                    <More color="#606266"/>
                  </el-icon>
                </span>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item v-for="(value,index) in dropdownitemList"
                                      @click="onClickDropdownItem(value.label,library.libraryId)">
                      {{ value.label }}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
              <!--编辑下拉框-END-->
            </el-menu-item>
          </el-sub-menu>

        </el-menu>
      </el-scrollbar>
    </el-col>
    <!--<el-col :span="20" style="display: flex;max-height: 58vh;overflow: auto;">-->
    <el-col :span="18" style="max-height: 52vh">
      <SysWordCollection v-if="collectLibraryObj.collectLibraryType===LibraryTypeEnum.SYSTEM" :collectLibraryIdValue="collectLibraryObj.collectLibraryId"/>
      <PersonWordTable v-else-if="collectLibraryObj.collectLibraryType===LibraryTypeEnum.PERSONAL" :collectLibraryIdValue="collectLibraryObj.collectLibraryId"/>
    </el-col>
  </el-row>
  <!--iPad端_菜单栏_END-->

  <!--移动端_菜单栏_START-->
  <el-row v-if="isMobile" style="width: 100%;height: 100%;">
    <el-col :span="24">
      <!--个人词库_START-->
      <el-row style="border-bottom: 1px solid #a9a9a9;padding-bottom: 4px; margin: 0 2vw 0 2vw">
        <el-col :span="24">
          <el-row style="display: flex; justify-content: space-between; align-items: center">
            <span style="font-size: 14px;font-weight: bold">Personal Vocabulary Collections</span>
            <el-button type="primary" size="small" @click="onCreatePersonDictionary"><el-icon><Plus /></el-icon>New Collection</el-button>
          </el-row>
        </el-col>
      </el-row>
      <!--个人词库_END-->
      <!--词汇列表_START-->
      <el-row v-if="isMobileShowWordList">
        <!--单词菜单Menu_START-->
        <el-row style="
          width: 96vw;
          border: 1px solid #dedddd;
          height: 5vh; display: flex;
          align-items: center; margin: 0 2vw 0 2vw">
          <el-col :span="24">
            <span style="color: #1481f1; cursor: pointer" @click="onClickVocabularyCollections">Vocabulary Collections</span>
            <span style="margin-left: 1vw">></span>
            <span style="margin-left: 1vw">{{mobileShowDictionaryMenuTitle}}</span>
          </el-col>
        </el-row>
        <!--单词菜单Menu_END-->
        <el-row v-if="collectLibraryObj.collectLibraryType===LibraryTypeEnum.SYSTEM">
          <SysWordCollection :collectLibraryIdValue="collectLibraryObj.collectLibraryId"/>
        </el-row>
        <el-row v-else-if="collectLibraryObj.collectLibraryType===LibraryTypeEnum.PERSONAL">
          <PersonWordTable :collectLibraryIdValue="collectLibraryObj.collectLibraryId"/>
        </el-row>
      </el-row>
      <!--词汇列表_END-->
      <div v-if="!isMobileShowWordList" v-for="(item, index) in dictionaryList">
        <!--个人词库_START-->
        <div v-if="item.libraryType === LibraryTypeEnum.PERSONAL">
          <!--个人词库列表_START-->
          <el-row
              style="
                margin: 3vh 4vw 3vh 4vw;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              v-for="(library, libraryId) in item.libraryList"
              :key="library.libraryId"
              @click="onClickItem(library, item.libraryType)"
          >
            <div class="folder-card person-folder-card">
              <div class="folder-icon">📝</div>
              <div class="folder-name">{{library.libraryName}}</div>
            </div>
          </el-row>
          <!--个人词库列表_END-->
        </div>
        <!--个人词库_END-->

        <!--系统词库_START-->
        <div v-if="item.libraryType === LibraryTypeEnum.SYSTEM">
          <el-row style="border-bottom: 1px solid #a9a9a9; padding-bottom: 4px; margin: 0 4vw; display: flex; align-items: center;">
            <el-col :span="24">
              <span style="font-size: 14px; font-weight: bold">System Vocabulary Collections</span>
            </el-col>
          </el-row>
          <el-row
              style="
                margin: 3vh 4vw 3vh 4vw;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              v-for="(library, libraryId) in item.libraryList"
              :key="library.libraryId"
              @click="onClickItem(library, item.libraryType)"
          >
            <div class="folder-card system-folder-card">
              <div class="folder-icon">🎓</div>
              <div class="folder-name">{{library.libraryName}}</div>
            </div>
          </el-row>

        </div>
        <!--系统词库_END-->
      </div>
    </el-col>
  </el-row>
  <!--移动端_菜单栏_END-->
  <!-- 创建收藏夹 -->
  <el-dialog v-if="isCreateCollectDictionary"
             :width="isDesktop? '40vw': (isTablet? '60vw':'98vw')"
             v-model="isCreateCollectDictionary"
             :title="title" append-to-body
             @close="onCreateCollectDictionaryClose">
    <!--删除-START-->
    <div v-if="title === dialogTitleEnum.DELETE">
      <span>Are you sure you want to delete the folder named </span><span
        style="color: red">{{ NewDictionaryTitle }}&nbsp;</span><span>?</span>
    </div>
    <!--删除-END-->
    <div v-else>
      <h3>Title</h3>
      <el-input v-model="NewDictionaryTitle" placeholder="Please input title" size="large"></el-input>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="title === dialogTitleEnum.DELETE" type="primary" @click="onCreateCollectDictionarySave(title)">Sure
        </el-button>
        <el-button v-else type="primary" @click="onCreateCollectDictionarySave(title)">Save</el-button>
        <el-button @click="onCreateCollectDictionaryClose">Close</el-button>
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
import {defineExpose} from 'vue';
import {
  addCollectArticleFileGroup,
  getCollectArticleFileGroup, getCollectArticleGroupById, removeCollectArticleFileGroup
} from "../../../api/collect/collectArticle/collectArticleGroupController.js";
import SysWordCollection from './SysWordCollection.vue';
import PersonWordTable from './PersonWordTable.vue';
import {
  addLibrary, deleteLibraryByLibraryId,
  editLibrary,
  getLibraryById,
  getLibraryList
} from "../../../api/collect/collectWord/libraryController.js";
import {getWordListByLibraryId} from "../../../api/collect/collectWord/wordController.js";

const LibraryTypeEnum = Object.freeze({
  SYSTEM: 2, // 系统词库
  PERSONAL: 0, // 个人词库
  CLASS: 1 // 班级词库
});
const dictionaryList = ref([]);
const router = useRouter();
const route = useRoute();
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()
const sidebarRouters = computed(() => permissionStore.sidebarRouters);
const showLogo = computed(() => settingsStore.sidebarLogo);
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const isCollapse = ref(false);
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
const isCreateCollectDictionary = ref(false);
const NewDictionaryTitle = ref('');               // 新建收藏夹名称
const collectLibraryObj = ref({
  collectLibraryId: "",
  collectLibraryType: ""
});  // 收藏夹词库id
const dropdownitemList = ref([
  {label: 'edit'},
  {label: 'delete'},
]);

const dialogTitleEnum = {
  CREATE: 'Create dictionary information',
  EDIT: 'Edit dictionary information',
  DELETE: 'Delete dictionary information',
};
const activeMenu = ref("");
const isMobileShowWordList = ref(false)
const mobileShowDictionaryMenuTitle = ref('')

// const activeMenu = computed(() => {
//   const {meta, path} = route;
//   if (meta.activeMenu) {
//     return meta.activeMenu;
//   }
//   return path;
// })


/** 点击下拉菜单事件 */
function onClickDropdownItem(label, libraryId) {
  switch (label) {
    case 'edit':
      editItem(libraryId);
      break;
    case 'delete':
      deleteItem(libraryId);
      break;
  }
}

/** 通过libraryId获取词库名称 */
function getCollectLibraryById(libraryId) {
  getLibraryById(libraryId).then(res => {
    if (res.code === 200) {
      NewDictionaryTitle.value = res.data.libraryName;
    }
  })
}

/** 下拉菜单编辑事件 */
function editItem(libraryId) {
  title.value = dialogTitleEnum.EDIT;
  isCreateCollectDictionary.value = true;
  getCollectLibraryById(libraryId);
}

/** 下拉菜单删除事件 */
function deleteItem(libraryId) {
  title.value = dialogTitleEnum.DELETE;
  getCollectLibraryById(libraryId);
  isCreateCollectDictionary.value = true;
}

// /** 获取菜单Item列表 */
// function getItemList(req) {
//   getBugArticleList(req).then(res => {
//     if (res.code === 200) {
//       itemList.value = res.data.rows
//     }
//   })
// }

/** 获取个人的字典列表 */
function getCollectDictionaryList() {
  getLibraryList().then(res => {
    if (res.code === 200) {
      dictionaryList.value = res.data;
      // collectLibraryId.value = res.data[0].libraryList[0].libraryId
      collectLibraryObj.value.collectLibraryId = res.data[0].libraryList[0].libraryId
      collectLibraryObj.value.collectLibraryType = dictionaryList.value[0].libraryType
      activeMenu.value = res.data[0].libraryList[0].libraryId
    }
  })
}

/** 创建新的个人词库事件 */
function onCreatePersonDictionary() {
  title.value = dialogTitleEnum.CREATE;
  isCreateCollectDictionary.value = true;
}

/** 新建词库取消事件 */
function onCreateCollectDictionaryClose() {
  getCollectDictionaryList();
  NewDictionaryTitle.value = '';
  isCreateCollectDictionary.value = false;
}


/** 新建个人词库 */
function onCreateCollectDictionary() {
  let req = {
    libraryName: NewDictionaryTitle.value
  }
  addLibrary(req).then(res => {
    if (res.code === 200) {
      ElMessage.success('New favorites is created successfully.');
      onCreateCollectDictionaryClose();
    } else {
      ElMessage.error(res.msg);
    }
  })
}

/** 修改词库名称 */
function onEditCollectDictionary() {
  let req = {
    // libraryId: collectLibraryId.value,
    libraryId: collectLibraryObj.value.collectLibraryId,
    libraryName: NewDictionaryTitle.value
  }
  editLibrary(req).then(res => {
    if (res.code === 200) {
      ElMessage.success(res.msg);
      onCreateCollectDictionaryClose();
    } else {
      ElMessage.error(res.msg);
    }
  })

}

/** 删除词库 */
function deleteCollectDictionary() {
  // deleteLibraryByLibraryId(collectLibraryId.value).then(res => {
  deleteLibraryByLibraryId(collectLibraryObj.value.collectLibraryId).then(res => {
    if (res.code === 200) {
      ElMessage.success(res.msg);
      onCreateCollectDictionaryClose();
    } else {
      ElMessage.error(res.msg);
    }
  })
}

/** 创建个人词库保存事件 */
function onCreateCollectDictionarySave(titleValue) {
  switch (titleValue) {
    case dialogTitleEnum.CREATE:
      onCreateCollectDictionary();
      break;
    case dialogTitleEnum.EDIT:
      onEditCollectDictionary();
      break;
    case dialogTitleEnum.DELETE:
      deleteCollectDictionary();
      break;

  }
}

/** 点击具体返回词库列表 */
function onClickVocabularyCollections() {
  isMobileShowWordList.value = false;
  mobileShowDictionaryMenuTitle.value = '';
}

/** 点击item */
function onClickItem(item, libraryType) {
  isMobileShowWordList.value = true
  mobileShowDictionaryMenuTitle.value = item.libraryName
  collectLibraryObj.value.collectLibraryType = libraryType
  activeMenu.value = item.libraryId.toString();
  // collectLibraryId.value = item.libraryId
  collectLibraryObj.value.collectLibraryId = item.libraryId
}

/** mobile端初始化 */
function initIsMobileShowWordList() {
  isMobileShowWordList.value = false;
  mobileShowDictionaryMenuTitle.value = ''
}

defineExpose({
  initIsMobileShowWordList
})
onMounted(() => {
  getCollectDictionaryList();
})
</script>
<style lang="scss" scoped>

.folder-card {
  width: 100%;
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  cursor: pointer;
}
.folder-card:hover {
  /*border-color: #379cf5;*/
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(79, 172, 254, 0.2);
}

.person-folder-card {
  background: linear-gradient(45deg, #2083b0 0%, #00b2ff 100%);
  color: white;

  .folder-icon {
    text-align: center;
    font-size: 30px;
    color: white;
  }

  .folder-name {
    text-align: center;
    font-size: 16px;
    font-weight: bold;
    color: white;
  }
}


.system-folder-card {
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.system-folder-card .folder-icon {
  text-align: center;
  font-size: 30px;
  color: white;
}

.system-folder-card .folder-name {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: white;
}


.el_scrollbar {
  width: 100%;
  min-height: 58vh;
  border-top: 1px solid #e3e3e3;
  border-right: 1px solid #e3e3e3;
}

</style>

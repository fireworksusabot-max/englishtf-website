<template>
  <div style="width: 100%;">
    <el-row>
      <el-col :span="3">
        <div class="logo" @click="onLogo">
          <img height="60" src="@/assets/logo/EnglishTF_logo.svg"/>
        </div>
      </el-col>
      <el-col :span="4">
        <a-menu
            :items="leftTabsValue"
            :selectedKeys="leftSelectedKeys"
            class="header_menu"
            mode="horizontal"
            theme="light"
            @click="onLeftItem"/>
      </el-col>
      <el-col :span="8">
        <a-menu
            :selectedKeys="selectedKeys"
            :style="{ lineHeight: '64px' }"
            class="header_menu"
            mode="horizontal"
            theme="light">
          <a-menu-item v-for="(item,index) in tabsValue" :key="item.articleTypeId" @click="onItem(item)">
            {{ item.articleTypeName }}
          </a-menu-item>
        </a-menu>
      </el-col>
      <el-col :span="5">
        <div class="header_input">
          <div class="input-wrapper">
            <el-input
              v-model="keyword"
              @input="autoCompletion"
              placeholder="Please Input"
              clearable
              style="width: 340px">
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
    </el-col>
      <el-col :span="3">
        <div class="header_right_icon">
          <span>
             <el-badge is-dot>
                <img src="@/assets/images/student/icon/message.png" style="width: 25px;"/>
                <span class="header_right_icon_click" @click="onMessage">Message</span>
             </el-badge>
          </span>
          <span>
            <el-badge is-dot>
              <img src="@/assets/images/student/icon/code.png" style="width: 28px;margin-left: 1vw"/>
              <span class="header_right_icon_click" @click="onCode">Join</span>
            </el-badge>
          </span>
        </div>
      </el-col>
      <el-col :span="1">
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

    <!-- 消息-START -->
    <MessageInfo ref="messageInfo"/>
    <!-- 消息-END -->

    <!-- Code-START -->
    <CodeInfo ref="codeInfo"/>
    <!-- Code-END -->

  </div>
</template>

<script setup>
import useUserStore from '@/store/modules/user';
import {getUserProfile} from "@/api/system/user";
import {Search} from '@element-plus/icons-vue';
import {ElMessage, ElMessageBox} from "element-plus";
import {ref,watch} from "vue";
import {listArticleType} from "@/api/article/articleType.js";
import {useRouter} from 'vue-router'
import useArticleTypeStore from '@/store/modules/articleInfoType.js';
import {storeToRefs} from "pinia";
import MessageInfo from '@/layout/components/messageInfo/index.vue';
import CodeInfo from "@/layout/components/codeInfo/index.vue";
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";
import {getAutoCompletionDataList} from "../../api/es/articleSearchController.js";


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

// 点击菜单项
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

//获取文字类型列表
function getTextTypeList(req) {
  listArticleType(req).then(res => {
    if (res.code === 200) {
      tabsValue.value = res.rows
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
:where(.css-dev-only-do-not-override-16pw25h).ant-menu-dark {
  background-color: #FFFFFF;
  color: #000000;
}

.logo {
  display: flex;
  align-items: center; /* 垂直居中 */
  width: 15vw;
  height: 100%;
  //padding: 2vh 0 2vh 2vw;
  cursor: pointer;
}

:deep(.ant-menu-title-content) {
  font-size: 18px;
}

.user_info {
  width: 100%;
}

.header_input {
  display: flex; /* 启用 Flexbox 布局 */
  align-items: center; /* 让子元素在垂直方向上居中对齐 */
  height: 100%;
}

.input-wrapper {
  position: relative; /* 为绝对定位的子元素提供定位上下文 */
  width: 340px;
}

// 自动补全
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

.header_menu {
  display: flex; /* 启用 Flexbox 布局 */
  align-items: center; /* 让子元素在垂直方向上居中对齐 */
  height: 100%;
}

.header_right_icon {
  margin-left: 1vw;
  display: flex; /* 启用 Flexbox 布局 */
  justify-content: flex-end; /* 让子元素在水平方向上靠右对齐 */
  align-items: center; /* 让子元素在垂直方向上居中对齐 */
  height: 100%;
}

// 页眉_顶部栏_右侧_用户头像
.avatar-container {
  margin-right: 10px;
  justify-content: flex-end;
  display: flex;
  align-items: center;

  .avatar-wrapper {
    margin-top: 5px;
    position: relative;

    .user-avatar {
      cursor: pointer;
      width: 45px;
      height: 45px;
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

.header_right_icon_click {
  font-size: 18px;
  cursor: pointer;
}



</style>

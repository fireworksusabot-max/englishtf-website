<template>
  <!--页眉开始-->
  <div class="header">
    <!--页眉_背景图-->
    <img v-if="!isOpenDialog" class="header_background" src="@/assets/images/student/home_header.png"/>
    <!--页眉_顶部栏-->
    <div class="header_topbar">
      <el-row class="header_topbar_row">
        <!--页眉_顶部栏_左侧logo-->
        <el-col :span="2">
          <!--<div class="header_topbar_left_logo">-->
          <div style="width: 80px; height: 60px; margin-left: 30px">
          <!--  &lt;!&ndash;<img src="@/assets/logo/EF-LOGO.png" height="40"/>&ndash;&gt;-->
            <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%; width:100%;cursor: pointer" @click="onLogo"/>
          <!--  <span @click="onLogo" style="cursor: pointer;font-size: 18px; margin-left: 4px; position: relative; margin-top: 5px;">-->
          <!--     <img src="@/assets/images/student/home.png" style="height: 60%; margin-left: 30px; margin-bottom: 1px"/>-->
          <!--    Home-->
          <!--  </span>-->
          <!--</div>-->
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
              <!--<el-col>-->
              <!--  <div class="header_topbar_right_ClassTask">-->
              <!--    <a-badge :count="classTaskNum">-->
              <!--      <img class="header_topbar_right_ClassTask_img" src="@/assets/images/student/icon/message_active.png"/>-->
              <!--    </a-badge>-->
              <!--    <span>Tasks</span>-->
              <!--  </div>-->
              <!--</el-col>-->
              <!--页眉_顶部栏_右侧_Class Task-->
              <el-col>
                <div class="header_topbar_right_ClassTask">
                  <!--<a-badge :count="classTaskNum">-->
                  <!--  <img class="header_topbar_right_ClassTask_img" src="@/assets/images/student/icon/task_activate.png"/>-->
                  <!--</a-badge>-->
                  <!--<span>Tasks</span>-->
                  <!--<span @click="onTask">-->
                  <!--  <el-badge is-dot>-->
                  <!--    <img src="@/assets/images/student/icon/task.png" style="width: 25px;margin-left: 1vw"/>-->
                  <!--    <span style="cursor: pointer;font-size: 18px;">Tasks</span>-->
                  <!--  </el-badge>-->
                  <!--</span>-->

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
    <div v-if="!isOpenDialog">
      <!--页眉_搜索栏上方-->
      <div class="header_topbar_above">
        <!--页眉_搜索栏上方_文字-->
        <div class="header_topbar_above_text">
          <!--EnglishTF-->
        </div>
      </div>
      <!--页眉_搜索输入框-->
      <div class="header_topbar_search">
        <div style="text-align: center">
          <!--:suffix-icon="Search"-->
          <el-input
              v-model="input1"
              class="header_topbar_search_input"
              clearable
              placeholder="Please Input"
              size="large">
            <template #append>
              <el-icon style="cursor: pointer" @click="onSearch(input1)">
                <Search/>
              </el-icon>
            </template>
          </el-input>
        </div>
      </div>
    </div>
  </div>
    <!--页眉结束-->
    <!--正文开始-->
    <div>
      <a-row v-if="!isOpenDialog">
        <!--正文中间列表开始-->
        <a-col :offset="5" :span="11" style="padding-left: 3vw">
          <a-tabs
              v-if="!isShowSearchArticleResult"
              v-model:activeKey="activeKey"
              :style="{ height: '200px' }"
              size="large"
              tab-position="top"
              @tabClick="tabClick"
          >
            <a-tab-pane v-for="(item,index) in tabsValue" :key="item.articleTypeId" :tab="`${item.articleTypeName}`">
              <!--正文文章列表-->
              <a-list
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list"
                  item-layout="horizontal"
              >
                <!--<template #loadMore>-->
                <!--  <div-->
                <!--      v-if="!initLoading && !loading"-->
                <!--      :style="{ textAlign: 'center', marginTop: '12px', height: '32px', lineHeight: '32px' }"-->
                <!--  >-->
                <!--    <a-button @click="onLoadMore">loading more</a-button>-->
                <!--  </div>-->
                <!--</template>-->
                <template #renderItem="{ item }">
                  <a-list-item>
                    <img
                        :src="item.articleCover"
                        alt="logo"
                        width="272"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta
                          :description="item.articleIntroduction"
                          style="margin-left: 5px"
                      >
                        <template #title>
                          <h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>
              <el-pagination
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="total,prev, pager, next, jumper"
                  @current-change="handleCurrentChange"
              />
            </a-tab-pane>
          </a-tabs>
          <SearchArticleResult ref="searchArticleResult"/>
        </a-col>
        <!--正文中间列表结束-->
        <!--正文右侧_热榜开始-->
        <a-col :offset="1" :span="7" style="padding-left: 4vw">
          <el-card class="update-log">
            <template v-slot:header>
              <div class="clearfix">
                <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px"/>
                <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <!--<img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/> 换一换-->
                  <img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/>
                  <span style="font-size: 16px; margin-left: 5px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="large">
                <!--<template #renderItem="{ item }">-->
                <a-list-item v-for="(item,index) in hotArticlesInfoList">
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
                            <img
                                :src="item.articleCover"
                                alt="logo"
                                width="102"
                            />
                          </el-col>
                          <el-col :span="15" style="font-size: 16px;">
                            {{ item.articleTitle }}
                          </el-col>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
                <!--</template>-->
              </a-list>
            </div>
          </el-card>
        </a-col>
        <!--正文右侧_热榜结束-->
      </a-row>
      <!-- 消息-START -->
      <MessageInfo ref="messageInfo"/>
      <!-- 消息-END -->

      <!-- Code-START -->
      <CodeInfo ref="codeInfo"/>
      <!-- Code-END -->

      <!--关于我们-START-->
      <div v-if="isOpenDialog" style="width: 100%">
        <img src="@/assets/images/visitor/About_us.jpg" style="width: 100%;padding-top:8vh;height: 100vh"/>
      </div>
      <!--关于我们-END-->
    </div>

  <!--正文结束-->
</template>

<script setup>
import {ref} from 'vue'
import {Search} from '@element-plus/icons-vue'
import useUserStore from '@/store/modules/user'
import {ElMessage, ElMessageBox} from "element-plus";
import {listArticleType} from "../../api/article/articleType.js";
import {getArticleInfo, listArticleInfo, publishList} from "../../api/article/articleInfo.js";
import {useRouter} from 'vue-router'
import useArticleInfoStore from "../../store/modules/articleInfo.js";
import {listHotArticlesInfo} from "../../api/hotArticles/hotArticles.js";
import SearchArticleResult from '@/views/student/searchArticleResult.vue';
import MessageInfo from '@/layout/components/messageInfo/index.vue';
import CodeInfo from "@/layout/components/codeInfo/index.vue";
import {getToken} from "../../utils/auth.js";
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";

const isOpenDialog = ref(false);
const messageInfo = ref();
const codeInfo = ref();
const router = useRouter()
const articleInfoStore = useArticleInfoStore()
//任务数量
const classTaskNum = ref(0)
const userStore = useUserStore()
const input1 = ref('')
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
  pageSize: '10',
  articleTypeId: ''
});
const hotArticlesInfoList = ref([]);    // 文章热榜列表
const hotArticlesInfoListParams = ref({
  pageNum: '1',
  pageSize: '5',
});
const searchArticleResult = ref('')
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
    label: 'My Space',
    title: 'My Space',
  }
])
const leftSelectedKeys =ref(['0'])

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
function onLogo() {
  isOpenDialog.value = false;
  router.push("/student");
}

/** 搜索功能 */
function onSearch(text) {
  if (!text) {
    searchArticleResult.value.resetArticle()
    isShowSearchArticleResult.value = false
  } else {
    isShowSearchArticleResult.value = true
    searchArticleResult.value.getSearchQuestionVOByPage(text)
  }
}

/** 触发tabs */
function tabClick(val) {
  queryParams.value.pageNum = 1
  queryParams.value.articleTypeId = val
  getTextListByTypeList(queryParams.value)
};

/** 换一换 */
function onRefresh() {
  // console.log('换一换')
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
  articleInfoStore.setArticleInfo(item)
  router.push('/articleInfo')
}

/** 初次获取文章热榜列表 */
function initHotArticles(query) {
  listHotArticlesInfo(query).then(res => {
    if (res.code === 200) {
      // console.log(res.rows)
      // console.log(res.total)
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
/** 点击任务 */
// function onTask() {
//   isOpenDialog.value = false;
//   ElMessage.warning("Task module 正在开发中~")
// }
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
/** 处理websocket */
// function extractedWS(token) {
//   const socket = new WebSocket(`ws://127.0.0.1:8090/ws?token=${token}`); // 连接到Netty WebSocket服务器
//
//   socket.onopen = () => {
//     console.log('WebSocket connection established');
//   };
//
//   socket.onmessage = (event) => {
//     messages.value.push(event.data); // 接收到消息时推送到消息列表
//     console.log(event.data)
//   };
//
//   socket.onerror = (error) => {
//     console.error('WebSocket error: ', error);
//   };
//
//   socket.onclose = () => {
//     console.log('WebSocket connection closed');
//   };
// }
onMounted(() => {
  initLoading.value = false;
  getTextTypeList(null);
  // queryParams.value.articleTypeId = getTextTypeList(null);
  // getTextListByTypeList(queryParams.value);
  initHotArticles(hotArticlesInfoListParams.value);
  // let token = getToken();
  // console.log('token=>',token)
  // extractedWS(token);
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
        width: 385px;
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

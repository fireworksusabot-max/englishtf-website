<template>
  <div class="navbar">
    <div class="left-menu">
      <a-menu v-model:selectedKeys="current" :items="items" mode="horizontal" @click="onMenuClick"/>
    </div>
    <div class="right-menu">
      <template v-if="appStore.device !== 'mobile'">
        <header-search id="header-search" class="right-menu-item"/>
        <screenfull id="screenfull" class="right-menu-item hover-effect"/>
      </template>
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
              <el-dropdown-item @click="onUserInfoHandle">个人中心</el-dropdown-item>
              <el-dropdown-item command="logout" divided>
                <span>退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue';
import {useRouter} from 'vue-router'
import {ElMessageBox} from 'element-plus'
import Screenfull from '@/components/Screenfull'
import HeaderSearch from '@/components/HeaderSearch'
import useAppStore from '@/store/modules/app'
import useUserStore from '@/store/modules/user'
import useSettingsStore from '@/store/modules/settings'
import {MailOutlined, AppstoreOutlined, SettingOutlined} from '@ant-design/icons-vue';
import usePermissionStore from '@/store/modules/permission'


const permissionStore = usePermissionStore()
const sidebarRouters = computed(() => permissionStore.sidebarRouters);
const router = useRouter()
const current = ref(['']);
const appStore = useAppStore()
const userStore = useUserStore()
const settingsStore = useSettingsStore()

const items = ref([
  {
    key: '/root/bugModule',
    icon: () => h(MailOutlined),
    label: '爬虫平台',
    title: '爬虫平台',
  },
  {
    key: '/root/articleManageModule',
    icon: () => h(AppstoreOutlined),
    label: '文章管理模块',
    title: '文章管理模块',
  },
  {
    key: '/root/webResultTask',
    icon: () => h(AppstoreOutlined),
    label: '任务管理模块',
    title: '任务管理模块',
  },
  {
    key: '/root/gptArticlePromptManageModule',
    icon: () => h(SettingOutlined),
    label: '文章AI概述管理模块',
    title: '文章AI概述管理模块',
  },
  {
    key: '/root/wordTranslateManageModule',
    icon: () => h(SettingOutlined),
    label: '生词翻译管理模块',
    title: '生词翻译管理模块',
  },
  {
    key: '/root/hotArticlesInfoManage',
    icon: () => h(SettingOutlined),
    label: '文章热榜管理',
    title: '文章热榜管理',
  },
  {
    key: '/root/wordSysDictionary',
    icon: () => h(SettingOutlined),
    label: '系统词库管理',
    title: '系统词库管理',
  },
]);

function onUserInfoHandle() {
  current.value = [''];
  router.push('/root/profile')
}

// 选中menu调用
function onMenuClick(item) {
  router.push(item.key)
}


function handleCommand(command) {
  switch (command) {
    case "setLayout":
      setLayout();
      break;
    case "logout":
      logout();
      break;
    default:
      break;
  }
}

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

const emits = defineEmits(['setLayout'])

function setLayout() {
  emits('setLayout');
}

onMounted(() => {
  current.value = ['/root/bugModule']
  router.push('/root/bugModule')
})
</script>

<style lang='scss' scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .left-menu {
    float: left;
    height: 100%;
    line-height: 50px;
    display: flex;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;
    display: flex;

    &:focus {
      outline: none;
    }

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
  }
}
</style>

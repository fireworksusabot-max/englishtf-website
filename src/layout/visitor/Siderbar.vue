<!--游客页菜单-->
<template>
  <!--菜单栏-->
  <el-row style="height: 100%;">
    <el-col :span="6" style="display: flex">
      <el-scrollbar  class="el_scrollbar" :class="sideTheme" wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        text-color="1F1F1F"
        :unique-opened="true"
        :active-text-color="theme"
        :collapse-transition="false"
        mode="vertical"
      >
        <el-menu-item index="Skill-building" class="menu-item" @click="onMenu1">
          <el-row>
            <el-col :span="12">
              <img class="menu-item-icon" src="https://images.ctfassets.net/sq0eid03ylln/4QjLW5xQeFHswgQt6EFNxo/408e96e72e42a4f1403f8372fc21ca66/HOME_skill.png"/>
            </el-col>
            <el-col :span="12">
              <div class="menu-item-text">Skill-building</div>
            </el-col>
          </el-row>
        </el-menu-item>
        <el-menu-item index="Comprehensive" class="menu-item" @click="onMenu2">
          <el-row>
            <el-col :span="12">
              <img class="menu-item-icon" src="https://images.ctfassets.net/sq0eid03ylln/sUoHJhx9TpbY6CHztovXe/497d041cc367e351c70ca5d236961f90/icon-blue-Active_2x.png"/>
            </el-col>
            <el-col :span="12">
              <div class="menu-item-text">Comprehensive</div>
            </el-col>
          </el-row>
        </el-menu-item>
        <el-menu-item index="Relevant" class="menu-item" @click="onMenu3">
          <el-row>
            <el-col :span="12">
              <img class="menu-item-icon" src="https://images.ctfassets.net/sq0eid03ylln/6Ya3pClrQgvDwYmsvKbsme/71998efc1b48ae9c55f568593c89ad01/Search_Icon.png"/>
            </el-col>
            <el-col :span="12">
              <div class="menu-item-text">Relevant</div>
            </el-col>
          </el-row>
        </el-menu-item>
      </el-menu>
    </el-scrollbar>
    </el-col>
    <el-col :span="18">
      <el-card>
        <img src="@/assets/images/visitor/functionImg.png" style="width: 100%"/>
      </el-card>

      <!--<router-view/>-->
    </el-col>
  </el-row>
</template>

<script setup>
import useSettingsStore from '@/store/modules/settings'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

function onMenu1() {ElMessage.warning('Skill-building功能正在开发中......')}
function onMenu2() {ElMessage.warning('Comprehensive功能正在开发中......')}
function onMenu3() {ElMessage.warning('Relevant功能正在开发中......')}
const router = useRouter();
const route = useRoute();
const settingsStore = useSettingsStore()
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const isCollapse = ref(false)
const itemList = ref([])
const activeMenu = computed(() => {
  const { meta, path } = route;
  if (meta.activeMenu) {
    return meta.activeMenu;
  }
  return path;
})


</script>
<style scoped>
.el_scrollbar {
  width: 100%;
}
.menu-item {
  height: 15vh;
  margin: 2vw;
  border: 1px solid #FFFFFF;
  box-shadow: 0 0 8px #7a7878;
}
.menu-item-icon {
  width: 3vw;
}
.menu-item-text {
  display: flex;
  font-size: 20px;
  float: left;
  align-items: center;
}
</style>

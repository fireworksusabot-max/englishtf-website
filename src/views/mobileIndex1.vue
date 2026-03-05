<template>
  <div class="mobile-index">
    <!--<div class="header">-->
    <!--  <el-row align="middle" justify="space-between">-->
    <!--    &lt;!&ndash; Logo区域 &ndash;&gt;-->
    <!--    <el-col :span="10">-->
    <!--      <div class="header-logo" @click="onIndex">-->
    <!--        <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%" />-->
    <!--      </div>-->
    <!--    </el-col>-->
    <!--    &lt;!&ndash; 按钮区域 &ndash;&gt;-->
    <!--    <el-col :span="14">-->
    <!--      <div class="header-buttons">-->
    <!--        <a-button type="link" class="header-btn" @click="onAboutUs">-->
    <!--          About us-->
    <!--        </a-button>-->
    <!--        <a-button type="link" class="header-btn" @click="onSignUp">-->
    <!--          Sign up-->
    <!--        </a-button>-->
    <!--        <a-button type="link" class="header-btn" @click="onSignIn">-->
    <!--          Sign in-->
    <!--          <el-icon class="signin-icon"><Right /></el-icon>-->
    <!--        </a-button>-->
    <!--      </div>-->
    <!--    </el-col>-->
    <!--  </el-row>-->
    <!--</div>-->

    <!--  轮播图-->
    <div v-if="!isOpenDialog" class="content-area">
      <el-carousel :interval="5000" height="30vh" arrow="always" :loop="false" class="custom-carousel">
        <el-carousel-item key="lunbo1">
          <img src="@/assets/images/visitor/banner/Banner_1.jpg" class="banner-img"/>
        </el-carousel-item>
        <el-carousel-item key="lunbo2">
          <img src="@/assets/images/visitor/banner/Banner_2.jpg" class="banner-img"/>
        </el-carousel-item>
        <el-carousel-item key="lunbo3">
          <img src="@/assets/images/visitor/banner/Banner_3.jpg" class="banner-img"/>
        </el-carousel-item>
        <el-carousel-item key="lunbo4">
          <img src="@/assets/images/visitor/banner/Banner_4.jpg" class="banner-img"/>
        </el-carousel-item>
        <el-carousel-item key="lunbo5">
          <img src="@/assets/images/visitor/banner/Banner_5.jpg" class="banner-img"/>
        </el-carousel-item>
      </el-carousel>
    </div>

    <!--移动端_关于我们-->
    <div v-if="isOpenDialog" class="content-area">
      <img src="@/assets/images/visitor/About_us.jpg" style="width: 100vw"/>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import useUserStore from '@/store/modules/user'
import { useBreakpoints } from '@vueuse/core'

const router = useRouter();
const isOpenDialog = ref(false);

const breakpoints = useBreakpoints({
  mobile: 768,
  tablet: 992,
  desktop: 1200
})

const isMobile = breakpoints.smaller('mobile')

// 监听窗口变化，如果变为非移动端，跳回 PC 首页
watch(isMobile, (val) => {
  if (!val) {
    router.push('/home/index')
  }
})

// logo首页
function onIndex() {
  isOpenDialog.value = false;
  // 如果当前已经在 mobile 页面，不需要 push
  // router.push('/home/index') // 注意：这可能会导致跳回 PC 页面如果没处理好
}

// AboutUs
function onAboutUs() {
  isOpenDialog.value = true;
}

// 注册
function onSignUp() {
  router.push('/register')
}

// 登录
function onSignIn() {
  router.push('/login')
}

onMounted(() => {
  if (!isMobile.value) {
    router.push('/home/index')
  }
  useUserStore().logOut().then(() => {
  })
})
</script>

<style lang='scss' scoped>
.mobile-index {
  height: 100%;
  width: 100%;
  background-size: cover;
  overflow-x: hidden;
}

.header {
  padding: 10px 0;
}

// 头部logo
.header-logo {
  margin-left: 2vw;
  height: 6vh;
  cursor: pointer;
  img {
    height: 100%;
    object-fit: contain;
  }
}

.header-buttons {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 2vw;
  gap: 2px;
}

.header-btn {
  font-size: 12px;
  padding: 2px 4px;
  white-space: nowrap;
  color: #04397B;

  :deep(span) {
    display: flex;
    align-items: center;
  }
}

.signin-icon {
  margin-left: 2px;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content-area {
  width: 100%;
}

:deep(.custom-carousel) {
  .el-carousel__arrow {
    background-color: rgba(31, 45, 61, 0.3);
    color: #fff;
    width: 30px;
    height: 30px;
    font-size: 14px;

    /* 强制居中 */
    top: 50% !important;
    transform: translateY(-50%) !important;

    /* 确保在图片之上 */
    z-index: 10;
  }

  .el-carousel__arrow--left {
    left: 10px !important;
  }

  .el-carousel__arrow--right {
    right: 10px !important;
  }
}
</style>

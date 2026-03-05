<template>
  <div class="mobile-index">
    <div class="header">
      <el-row align="middle" justify="space-between">
        <!-- Logo区域 -->
        <el-col :span="6">
          <div class="header-logo" @click="onIndex">
            <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%" />
          </div>
        </el-col>
        <!-- 按钮区域 -->
        <el-col :span="18">
          <div class="header-buttons">
            <a-button type="link" class="header-btn" @click="onAboutUs">
              About us
            </a-button>
            <a-button type="link" class="header-btn" @click="onSignUp">
              Sign up
            </a-button>
            <a-button type="link" class="header-btn sign-in-btn" @click="onSignIn">
              <span>Sign in</span>
              <el-icon class="signin-icon"><Right /></el-icon>
            </a-button>
          </div>
        </el-col>
      </el-row>
    </div>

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

    <!-- 移动端_项目介绍_START -->
    <div v-if="!isOpenDialog" class="features-section">
      <div class="section-header">
        <h2>Explore Features</h2>
        <p>Discover how we help you learn</p>
      </div>

      <div 
        v-for="(feature, index) in features" 
        :key="index" 
        class="feature-card"
        :style="{ backgroundColor: feature.bgColor }"
      >
        <!-- 背景水印图标 -->
        <div class="feature-watermark">
          <component :is="feature.icon" />
        </div>

        <div class="card-header">
          <div class="feature-icon-wrapper">
            <el-icon :size="32" :color="feature.iconColor">
              <component :is="feature.icon" />
            </el-icon>
          </div>
          <div class="card-arrow">
            <el-icon :color="feature.iconColor"><Right /></el-icon>
          </div>
        </div>

        <div class="feature-content">
          <h2 class="feature-title-en">{{ feature.titleEn }}</h2>
          <h3 class="feature-title-cn">{{ feature.titleCn }}</h3>
          <div class="divider"></div>
          <p class="feature-desc-en">{{ feature.descEn }}</p>
          <p class="feature-desc-cn">{{ feature.descCn }}</p>
        </div>
      </div>
    </div>
    <!-- 移动端_项目介绍_END -->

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
import { 
  DataBoard, 
  Collection, 
  Trophy, 
  DataLine, 
  Files,
  Right
} from '@element-plus/icons-vue'

const router = useRouter();
const isOpenDialog = ref(false);

const features = [
  {
    titleEn: 'Teacher Tools',
    titleCn: '老师教学助手',
    descEn: 'to help teachers manage students, select articles, and assign reading homework.',
    descCn: '专门为老师用户设立独特功能，用于班组、学生管理，挑选文章，发布作业。',
    icon: DataBoard,
    bgColor: '#FFF5E6', // 米色
    iconColor: '#E6A23C'
  },
  {
    titleEn: 'Personal library',
    titleCn: '个人图书馆',
    descEn: 'made to fit each individual\'s interests in different articles, vocabulary, and homework assignments.',
    descCn: '单独为每个用户配置，用于收藏自己喜欢的文章和正在学习的词汇。利于复习巩固。',
    icon: Collection,
    bgColor: '#FFFAEB', // 浅黄
    iconColor: '#FBC02D'
  },
  {
    titleEn: 'Fun Games',
    titleCn: '有趣的游戏',
    descEn: 'designed to help practice vocabulary, with flashcards, matching games, and quizzes.',
    descCn: '把英文学习变成有趣，单词学习卡，词语相关，抢答游戏。（正在开发）',
    icon: Trophy,
    bgColor: '#EBF5FF', // 浅蓝
    iconColor: '#409EFF'
  },
  {
    titleEn: 'Customized reading levels',
    titleCn: '分级阅读',
    descEn: 'made to fit the needs of each reader depending on their English proficiency with customizable difficulty.',
    descCn: '每篇文章都可以有不同难度的版本以适应读者的词汇量和英文水平。一定可以找到你合适的。',
    icon: DataLine,
    bgColor: '#F0F9EB', // 浅绿
    iconColor: '#67C23A'
  },
  {
    titleEn: 'OVER 10000 ARTICLES',
    titleCn: '1万多篇文章',
    descEn: 'covering topics interesting to young readers, such as History, Sciences, Nature, Art, and Fun Facts.',
    descCn: '包括科学、历史、自然、艺术、趣味故事等青少年感兴趣的话题。',
    icon: Files,
    bgColor: '#F4F4F5', // 浅灰
    iconColor: '#909399'
  }
]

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
  flex-shrink: 0;
  
  :deep(span) {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    height: 100%; /* 确保高度充满以进行垂直居中 */
  }
}

.sign-in-btn {
  min-width: 70px; /* 确保有足够的最小宽度 */
  display: inline-flex; /* 确保按钮本身是 flex 容器 */
  align-items: center;  /* 垂直居中 */
}

.signin-icon {
  margin-left: 2px;
  display: flex;       /* 图标容器也设为 flex */
  align-items: center; /* 图标内部垂直居中 */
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

.features-section {
  padding: 30px 20px;
  background-color: #fff;
}

.section-header {
  margin-bottom: 30px;
  text-align: center;
  
  h2 {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-size: 28px;
    font-weight: 800;
    color: #1a1a1a;
    margin: 0 0 8px 0;
    letter-spacing: -0.5px;
  }
  
  p {
    font-size: 14px;
    color: #8c8c8c;
    margin: 0;
    font-weight: 500;
  }
}

.feature-card {
  position: relative;
  border-radius: 24px;
  padding: 24px;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  overflow: hidden;
  animation: fadeInUp 0.6s ease-out backwards;
  border: 1px solid rgba(0,0,0,0.02);
}

.feature-card:active {
  transform: scale(0.98);
  box-shadow: 0 5px 15px -5px rgba(0, 0, 0, 0.1);
}

/* 依次延迟动画 */
.feature-card:nth-child(2) { animation-delay: 0.1s; }
.feature-card:nth-child(3) { animation-delay: 0.2s; }
.feature-card:nth-child(4) { animation-delay: 0.3s; }
.feature-card:nth-child(5) { animation-delay: 0.4s; }
.feature-card:nth-child(6) { animation-delay: 0.5s; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.feature-watermark {
  position: absolute;
  right: -20px;
  bottom: -30px;
  width: 140px;
  height: 140px;
  opacity: 0.08;
  transform: rotate(-15deg);
  pointer-events: none;
  color: #000;
  
  svg {
    width: 100%;
    height: 100%;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  z-index: 1;
}

.feature-icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.card-arrow {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: rgba(255,255,255,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-content {
  display: flex;
  flex-direction: column;
  z-index: 1;
}

.feature-title-en {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: 22px;
  font-weight: 800;
  color: #1a1a1a;
  text-transform: uppercase;
  margin: 0 0 4px 0;
  letter-spacing: 0.5px;
  line-height: 1.1;
}

.feature-title-cn {
  font-size: 15px;
  font-weight: 600;
  color: rgba(0,0,0,0.6);
  margin: 0 0 16px 0;
}

.divider {
  width: 40px;
  height: 4px;
  background-color: rgba(0,0,0,0.1);
  border-radius: 2px;
  margin-bottom: 16px;
}

.feature-desc-en {
  font-family: "Georgia", serif;
  font-size: 15px;
  color: #4a4a4a;
  line-height: 1.6;
  margin: 0 0 8px 0;
  font-style: italic;
}

.feature-desc-cn {
  font-size: 13px;
  color: #6a6a6a;
  line-height: 1.6;
  margin: 0;
  opacity: 0.8;
}
</style>

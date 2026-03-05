  <template>
    <div class="login" >
      <!--页眉_START-->
      <div >
        <el-row>
          <!-- Logo区域 -->
          <el-col :xs="12" :sm="14" :md="16" :lg="19" :xl="19">
            <div  class="header-logo" @click="onIndex">
              <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%" />
            </div>
          </el-col>
          <!-- 按钮区域 -->
          <el-col :xs="12" :sm="10" :md="8" :lg="5" :xl="5" class="header-btn-col">
            <div class="header-buttons">
              <a-button type="link" class="header-about-us" @click="onAboutUs">
                <span class="btn-text">About us</span>
              </a-button>
              <a-button type="link" class="header-signup" @click="onSignUp">
                <span class="btn-text">Sign up</span>
              </a-button>
              <a-button type="link" class="header-signin" @click="onSignIn">
                <span class="btn-text">Sign in</span>
                <el-icon class="signin-icon"><Right /></el-icon>
              </a-button>
            </div>
          </el-col>
        </el-row>
      </div>
      <!--页眉_END-->

      <div v-if="!isMobile">
        <!--  轮播图-->
        <div v-if="!isOpenDialog">
          <el-carousel :interval="5000" height="90vh" arrow="always"  :loop="false" >>
            <el-carousel-item key="lunbo1">
              <img src="@/assets/images/visitor/banner/Banner_1.jpg" style="width: 100%;height: auto"/>
            </el-carousel-item>
            <el-carousel-item key="lunbo2">
              <img src="@/assets/images/visitor/banner/Banner_2.jpg" style="width: 100%;height: auto"/>
            </el-carousel-item>
            <el-carousel-item key="lunbo3">
              <img src="@/assets/images/visitor/banner/Banner_3.jpg" style="width: 100%;height: auto"/>
            </el-carousel-item>
            <el-carousel-item key="lunbo4">
              <img src="@/assets/images/visitor/banner/Banner_4.jpg" style="width: 100%;height: auto"/>
            </el-carousel-item>
            <el-carousel-item key="lunbo5">
              <img src="@/assets/images/visitor/banner/Banner_5.jpg" style="width: 100%;height: auto"/>
            </el-carousel-item>
          </el-carousel>
        </div>

        <!--PC端_关于我们-START-->
        <div v-if="isDesktop && isOpenDialog" style="width: 100%">
          <img src="@/assets/images/visitor/About_us.jpg" style="width: 100%;height: 90vh"/>
        </div>
        <!--PC端_关于我们-END-->
      </div>

      <!--iPad端_移动端_关于我们-START-->
      <div v-if="(isTablet || isMobile) && isOpenDialog && !isMobile" style="width: 100%">
        <img src="@/assets/images/visitor/About_us.jpg" style="width: 100vw"/>
      </div>
      <!--PC端_关于我们-END-->

      <!-- 手机端_START -->
       <div v-if="isMobile">
         <!--  轮播图_START-->
         <div v-if="!isOpenDialog">
           <el-carousel :interval="5000" height="93vh" arrow="always"  :loop="false" >>
             <el-carousel-item key="lunbo1">
               <img src="@/assets/images/visitor/banner/Banner_mobile_1.jpg" style="width: 100%;height: auto"/>
             </el-carousel-item>
             <el-carousel-item key="lunbo2">
               <img src="@/assets/images/visitor/banner/Banner_mobile_2.jpg" style="width: 100%;height: auto"/>
             </el-carousel-item>
             <el-carousel-item key="lunbo3">
               <img src="@/assets/images/visitor/banner/Banner_mobile_3.jpg" style="width: 100%;height: auto"/>
             </el-carousel-item>
             <el-carousel-item key="lunbo4">
               <img src="@/assets/images/visitor/banner/Banner_mobile_4.jpg" style="width: 100%;height: auto"/>
             </el-carousel-item>
             <el-carousel-item key="lunbo5">
               <img src="@/assets/images/visitor/banner/Banner_mobile_5.jpg" style="width: 100%;height: auto"/>
             </el-carousel-item>
           </el-carousel>
         </div>
          <!--<MobileIndexView/>-->
         <!--  轮播图_END-->
         <!--  关于我们_START-->
         <div v-if="isDesktop && isOpenDialog" style="width: 100%">
           <img src="@/assets/images/visitor/About_us.jpg" style="width: 100%;height: 90vh"/>
         </div>
         <!--  关于我们_END-->
       </div>
      <!-- 手机端_END -->


      <!--  介绍 -->
      <!--<div class="main-introduce">-->

      <!--  &lt;!&ndash;title&ndash;&gt;-->
      <!--  <el-row class="introduce-title">-->
      <!--    <el-col :span="24">-->
      <!--      <div class="card-title-text">Instructional resources that connect and deliver</div>-->
      <!--    </el-col>-->
      <!--  </el-row>-->
      <!--  &lt;!&ndash;content&ndash;&gt;-->
      <!--  <el-row class="introduce-content">-->
      <!--    <el-col :span="24">-->
      <!--      <el-carousel :interval="5000" loop="false" height="10vh" autoplay="false">-->
      <!--        <el-carousel-item v-for="(item,index)  in introduceTextList" :key="index">-->
      <!--          <div justify="center" class="introduce-littleTitle">{{ item.introdyceText }}</div>-->
      <!--        </el-carousel-item>-->
      <!--      </el-carousel>-->
      <!--    </el-col>-->
      <!--  </el-row>-->
      <!--  &lt;!&ndash;menu&ndash;&gt;-->
      <!--  <div style="background-color: #EEEEEE;height: 2vh">-->
      <!--  </div>-->
      <!--  <el-row class="introduce-menu">-->
      <!--    <el-col :span="24">-->
      <!--      <Siderbar/>-->
      <!--    </el-col>-->
      <!--  </el-row>-->
      <!--</div>-->
    </div>
  </template>

  <script setup>
  import {useBreakpoints} from '@vueuse/core'
  import MobileIndexView from '@/views/mobileIndex.vue'

  const breakpoints = useBreakpoints({
    mobile: 768,    // < 768px 视为移动端
    tablet: 992,   // 768-992 视为平板
    desktop: 1200   // > 992 视为PC
  })

  const isMobile = breakpoints.smaller('mobile')    // <768px
  const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
  const isDesktop = breakpoints.greater('desktop')  // >1920px


  import TranslateSelection  from '@/components/TranslateSelection.vue';
  import Siderbar from '@/layout/visitor/Siderbar.vue';
  import { ElMessage } from 'element-plus'
  import useUserStore from '@/store/modules/user'

  const selectWords = ref()
  const isOpenDialog = ref(false);
  function openContextMenu(e) {
    // 获取鼠标选中的文字
    selectWords.value = window.getSelection().toString()
    alert(e)
  }
  // 轮播图
  const carouselImgs = ref([
    {imgUrl:'../assets/images/visitor/lunbo1.png', contentUrl:''},
    {imgUrl:'../assets/images/visitor/lunbo2.png', contentUrl:''},
  ])

  // 轮播文字
  const introduceTextList = ref([
    {
      introdyceText:'Teach skill-building strategies without ever sacrificing engagement with rigorous, standards-aligned activities, quizzes and resources that connect with students\' interests, background knowledge, and lived experiences.',
      contentUrl:''
    },
    {
      introdyceText:'Teachers can introduce and assess any curricular topic with our vast library of standards-aligned content and range of flexible question types.',
      contentUrl:''
    },
    {
      introdyceText:'Meet students where they are and quickly build the skills and knowledge to excel at grade-level standards with our differentiated content and scaffolding tools.',
      contentUrl:''
    },
  ])

  const router = useRouter();
  //logo首页
  function onIndex() {
    isOpenDialog.value = false;
    router.push('/home/index')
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

  // 监听窗口变化，如果是移动端则跳转到 mobileIndex
  watch(isMobile, (val) => {
    if (val) {
      router.push('/mobile/index')
    }
  })

  onMounted(()=>{
    // 初始化检测
    if (isMobile.value) {
      router.push('/mobile/index')
    }
    useUserStore().logOut().then(() => {
    })
  })
  </script>

  <style lang='scss' scoped>
  .login {
    height: 100%;
    width: 100%;
    background-size: cover;
  }

  // 头部logo
  .header-logo{
    margin-left: 1vw;
    height: 10vh;
    cursor: pointer;
  }

  // 头部按钮列布局
  .header-btn-col {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .header-buttons {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: nowrap;
  }

  // 头部关于我们
  .header-about-us {
    color: #04397B;
    display: flex;
    align-items: center;
    font-size: 20px;
    padding: 4px 8px;
    white-space: nowrap;
  }

  // 头部登录按钮
  .header-signup {
    display: flex;
    align-items: center;
    font-size: 20px;
    padding: 4px 8px;
    white-space: nowrap;
  }

  .header-signin {
    display: flex;
    align-items: center;
    font-size: 20px;
    padding: 4px 8px;
    white-space: nowrap;
  }

  .signin-icon {
    margin-left: 4px;
  }

  .btn-text {
    display: inline;
  }

  // 轮播图
  .el-carousel__item h3 {
    opacity: 0.75;
    line-height: 300px;
    margin: 0;
    text-align: center;
  }

  // 介绍
  .main-introduce {
    margin: 4vh 8vw 4vh 8vw;
  }

  // 卡片
  .introduce-title {
    width: 100%;
    background-color: #FFFFFF;
  }

  .card-title-text {
    text-align: center;
    font-size: 45px;
  }

  .introduce-content {
    margin-top: 4vh;
    text-align: center;
    background-color: #FFFFFF;
  }

  .introduce-littleTitle {
    padding: 0 5vw 0 5vw;
    color: #000000;
    font-size: 18px;
    font-weight: bold;
  }

  // 菜单图片
  .introduce-menu-img {
    width: 5px;
  }

  /* 移动端适配 */
  @media screen and (max-width: 768px) {
    // 头部logo适配
    .header-logo {
      margin-left: 2vw;
      height: 8vh;
    }

    // 头部按钮容器
    .header-buttons {
      gap: 4px;
    }

    // 头部按钮字体大小适配
    .header-about-us,
    .header-signup,
    .header-signin {
      font-size: 12px;
      padding: 2px 4px;
    }

    // 卡片标题字体适配
    .card-title-text {
      font-size: 28px;
      padding: 0 2vw;
    }

    // 介绍文字适配
    .introduce-littleTitle {
      padding: 0 3vw 0 3vw;
      font-size: 14px;
    }

    // 介绍区域边距适配
    .main-introduce {
      margin: 3vh 4vw 3vh 4vw;
    }
  }

  /* 超小屏幕设备 (小于 480px) */
  @media screen and (max-width: 480px) {
    // 进一步缩小头部
    .header-logo {
      height: 7vh;
      margin-left: 3vw;
    }

    // 按钮容器更紧凑
    .header-buttons {
      gap: 2px;
    }

    // 头部按钮更小字体
    .header-about-us,
    .header-signup,
    .header-signin {
      font-size: 10px;
      padding: 1px 2px;
    }

    // 按钮文字在超小屏幕可能需要简化
    .btn-text {
      font-size: 10px;
    }

    // 标题字体进一步缩小
    .card-title-text {
      font-size: 22px;
      padding: 0 3vw;
    }

    // 介绍文字进一步缩小
    .introduce-littleTitle {
      padding: 0 2vw 0 2vw;
      font-size: 12px;
    }

    // 介绍区域边距进一步缩小
    .main-introduce {
      margin: 2vh 2vw 2vh 2vw;
    }
  }

  /* 平板设备 (769px - 1024px) */
  @media screen and (min-width: 769px) and (max-width: 1024px) {
    .header-about-us,
    .header-signup,
    .header-signin {
      font-size: 16px;
    }

    .card-title-text {
      font-size: 35px;
    }

    .introduce-littleTitle {
      font-size: 16px;
    }

    .header-buttons {
      gap: 6px;
    }
  }
  </style>

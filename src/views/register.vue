<!--注册页面-->
<template>
  <div class="main">
    <!--页眉-->
    <div class="head_logo" @click="onLogo">
      <!--<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 606.7 131.2" role="img" aria-hidden="true" class="css-6vb1g2-Wc"><path fill="#0A6EFA" d="M110.6 110.6H69V20.7h20.9c11.4 0 20.7 9.3 20.7 20.7v69.2zm-48.5-.1H20.6V20.6h41.5v89.9zM0 131.2h131.2V0H0v131.2zm266.4-68.6c6.4 0 11.7 3.1 14 9.2H252c2.5-5.7 8.2-9.3 14.4-9.2m12 28.3c-2.1 4-5.9 6.4-12.2 6.4-8.3 0-13.7-4.8-15.4-11.9h46.5V80c0-17.7-13.1-32.3-31.1-32.3-17.3 0-31.1 14.3-31.1 32.1s12.1 32.1 31 32.1c15.2 0 25-7.9 30-20.9l-17.7-.1zm90.5-2.7-12.5-39.3h-16.2L326 88.1l-11.8-39.2h-16.7l19.5 61.6h16l14.7-39.3 13.3 39.3h15.9l21.6-61.6h-16.3zM205.8 47.7c-6.5-.1-12.7 3-16.6 8.1v-6.9h-16.4v61.6h16.5V76.9c0-10.3 5.2-14.8 11.5-14.8 7.3 0 11 4.8 11 13.1v35.3h16.7V72.9c0-15.9-8.5-25.2-22.7-25.2M520 21.1h16.5v89.3H520zm55.3 75.1c-9.2 0-16.1-7.2-16.1-16.6s7-16.5 16.1-16.5c8.9 0 15.4 7.4 15.4 16.5s-6.5 16.6-15.4 16.6m14.9-47.3v6c-4-4.3-10.1-7.3-17.9-7.3-13.6 0-29.2 10.2-29.2 32.1s16.2 32.1 29 32.1c7 .1 13.7-2.9 18.2-8.2v6.9h16.5V48.9h-16.6zm-108 13.5c6.4 0 11.7 3.1 14 9.2h-28.4c2.5-5.6 8.2-9.2 14.4-9.2m12 28.3c-2.1 4-5.9 6.4-12.2 6.4-8.3 0-13.7-4.8-15.4-11.9h46.5v-5.4c0-17.7-13.1-32.3-31.1-32.3-17.3 0-31.1 14.3-31.1 32.1s12.1 32.1 31 32.1c15.2 0 25-7.9 30-20.9l-17.7-.1zm-62-17.4c-7.3-2.6-14.6-3.2-14.6-6.8 0-2.6 1.9-4.9 6-4.9 3.8 0 6.5 1.5 6.8 5.9h16c-.6-13.3-10.1-19.8-23.3-19.8-13.7 0-22 8-22 18.7 0 11.3 7.5 15.8 14.8 18.2 7.3 2.5 14.8 3.2 14.8 7 0 3.4-1.8 5.4-6.5 5.4-3.8 0-7-1.7-7.3-6.2h-16.6c.4 14 8.5 20.9 23.9 20.9 14.8 0 22.4-9.6 22.4-20.3.1-11.1-7.2-15.5-14.4-18.1"></path></svg>-->
      <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 98%"/>
    </div>
    <!--正文-->
    <div class="center_content">
      <el-row class="center_form">

        <!--WeChat扫码-START-->
        <!--<el-col  :span="11">-->
        <!--  <div class="center_content_left">-->
        <!--    <el-row class="center_content_left_title">-->
        <!--      <h2 >Sign in through a provider</h2>-->
        <!--      <span class="center_content_left_title_text">Already have an account through WeChat Official Account?Scan QR Code through WeChat.</span>-->
        <!--    </el-row>-->
        <!--    <el-row class="center_content_left_qrcode">-->
        <!--      <div>-->
        <!--        <a-space direction="vertical" align="center">-->
        <!--          <a-qrcode :value="qrCodetext" />-->
        <!--          <span>[Scan WeChat]</span>-->
        <!--          &lt;!&ndash;<a-input v-model:value="qrCodetext" placeholder="-" :maxlength="60" />&ndash;&gt;-->
        <!--        </a-space>-->
        <!--      </div>-->
        <!--    </el-row>-->
        <!--  </div>-->
        <!--</el-col>-->
        <!--<el-col :span="1" >-->
        <!--  <a-divider type="vertical" style="height: 100%; background-color: #EFF0F1" />-->
        <!--</el-col>-->
        <!--WeChat扫码-END-->


        <!--<el-col :span="11">-->
        <el-col :span="24">
          <div class="center_content_right">
            <!--用户名-START-->
            <el-form ref="formRef" :model="registerForm" :rules="registerRules" status-icon>
              <el-row class="center_content_right_title">
                <h2>Sign up through EnglishTF</h2>
              </el-row>
              <el-form-item class="center_content_right_input" prop="username">
                <span class="center_content_right_input_username">UserName(用户名):</span>
                <el-input v-model="registerForm.username" clearable placeholder="Please input your username"/>
              </el-form-item>
              <!--用户名-END-->
              <!--密码-START-->
              <el-form-item prop="password">
                <span class="center_content_right_input_psw">Password(密码):</span>
                <el-input
                    clearable
                    v-model="registerForm.password"
                    :type="isPasswordVisible ? 'text' : 'password'"
                    placeholder="Please input your password">
                  <template #suffix>
                    <span @click="isPasswordVisible = !isPasswordVisible">
                      <el-icon v-if="isPasswordVisible"><View/></el-icon>
                      <el-icon v-else><Hide/></el-icon>
                    </span>
                  </template>
                </el-input>
              </el-form-item>
              <!--密码-END-->
              <!--确认密码-START-->
              <el-form-item prop="confirmPassword">
                <span class="center_content_right_input_psw">Confirm password(确认密码):</span>
                <el-input
                    clearable
                    v-model="registerForm.confirmPassword"
                    :type="isPasswordVisible ? 'text' : 'password'"
                    placeholder="Please enter your password again">
                  <template #suffix>
                    <span @click="isConfirmPasswordVisible = !isConfirmPasswordVisible">
                      <el-icon v-if="isConfirmPasswordVisible"><View/></el-icon>
                      <el-icon v-else><Hide/></el-icon>
                    </span>
                  </template>
                </el-input>
              </el-form-item>
              <!--确认密码-END-->
              <!-- 角色 - START -->
              <el-form-item class="center_content_right_input_psw" prop="role">
                <div style="display: flex; flex-direction: column; width: 100%;">
                  <div style="width: 100%;">
                    <span class="center_content_right_input_psw">Select Role(角色):</span>
                  </div>
                  <div style="width: 100%;">
                    <el-select v-model="registerForm.role" placeholder="Please select role" style="width: 100%;">
                      <el-option label="Student" value="100"/>
                      <el-option label="Teacher" value="101"/>
                      <!--<el-option label="Parent" value="102"/>-->
                    </el-select>
                  </div>
                </div>
              </el-form-item>
              <!-- 角色 - END -->
              <!-- 性别 - START -->
              <el-form-item class="center_content_right_input_psw" prop="sex">
                <div style="display: flex; flex-direction: column; width: 100%;">
                  <div style="width: 100%;">
                    <span class="center_content_right_input_psw">Gender(性别):</span>
                  </div>
                  <div style="width: 100%;">
                    <el-select v-model="registerForm.sex" placeholder="Please select gender" style="width: 100%;">
                      <el-option label="Man" value="0"/>
                      <el-option label="Woman" value="1"/>
                    </el-select>
                  </div>
                </div>
              </el-form-item>
              <!-- 性别 - END -->
              <!--&lt;!&ndash;邮箱-START&ndash;&gt;-->
              <!--<el-form-item class="center_content_right_input_psw" prop="email">-->
              <!--  <span class="center_content_right_input_psw">Email Address(邮箱地址):</span>-->
              <!--  <el-input v-model="registerForm.email" :disabled="isCounting" placeholder="Please provide your email address">-->
              <!--    <template #append>-->
              <!--      <el-button-->
              <!--          :disabled="isCounting"-->
              <!--          class="verification-btn"-->
              <!--          @click="getVerificationCode">-->
              <!--        {{ isCounting ? `Resend in ${countdown}s` : "Get Code" }}-->
              <!--      </el-button>-->
              <!--    </template>-->
              <!--  </el-input>-->
              <!--</el-form-item>-->
              <!--&lt;!&ndash;邮箱-END&ndash;&gt;-->
              <!--&lt;!&ndash;邮箱验证码-START&ndash;&gt;-->
              <!--<el-form-item class="center_content_right_input_psw" prop="verificationCode">-->
              <!--  <span class="center_content_right_input_psw">Email Verification Code(邮箱验证码):</span>-->
              <!--  <el-input v-model="registerForm.verificationCode" placeholder="Please enter the code sent to your email"/>-->
              <!--</el-form-item>-->
              <!--&lt;!&ndash;邮箱验证码-END&ndash;&gt;-->
              <el-row class="center_content_right_btn">
                <el-button size="large" style="width: 100%; font-size: 18px" type="primary" @click="handleSignUp">Sign
                  up
                </el-button>
              </el-row>
              <el-row class="center_content_right_register">
                <div class="center_content_right_register_text">
                  <span class="center_content_right_register_textLeft">Already have an account? </span>
                  <span class="center_content_right_register_textRight" @click="onSignIn">Sign in</span></div>
              </el-row>
            </el-form>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import useUserStore from '@/store/modules/user'
import {ElMessage} from "element-plus";
import {onRegister} from "../api/login.js";

// 定义倒计时和按钮禁用状态
const countdown = ref(0);
const isCounting = ref(false);
const qrCodetext = ref('https://www.baidu.com/');
const userStore = useUserStore()
const route = useRoute();
const router = useRouter();
const {proxy} = getCurrentInstance();

// 验证码获取函数
const getVerificationCode = () => {
  if (isCounting.value) return;

  // 启动倒计时
  countdown.value = 120;
  isCounting.value = true;

  const timer = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      clearInterval(timer);
      isCounting.value = false;
    }
  }, 1000);

  // 发送验证码的逻辑
  // console.log('发送验证码');
};

const registerForm = ref({
  username: '',
  password: '',
  confirmPassword: '',
  role: '',
  sex: '',
  // email: '',
  // verificationCode: ''
});

const registerRules = {
  username: [
    {required: true, message: 'Please input your username', trigger: 'blur'},
    {min: 3, max: 20, message: 'Username length should be 3 to 20 characters', trigger: 'blur'},
  ],
  password: [
    {required: true, message: 'Please input your password', trigger: 'blur'},
    {min: 6, message: 'Password length should be at least 6 characters', trigger: 'blur'},
  ],
  confirmPassword: [
    {required: true, message: 'Please confirm your password', trigger: 'blur'},
    {
      validator: (rule, value, callback) => {
        if (value !== registerForm.value.password) {
          callback(new Error('Passwords do not match'));
        } else {
          callback();
        }
      }, trigger: 'blur'
    }
  ],
  role: [
    {required: true, message: 'Please select a role', trigger: 'change'}
  ],
  sex: [
    {required: true, message: 'Please select gender', trigger: 'change'}
  ],
  // email: [
  //   { required: true, message: 'Please input your email address', trigger: 'blur' },
  //   { type: 'email', message: 'Please input a valid email address', trigger: 'blur' }
  // ],
  // verificationCode: [
  //   { required: true, message: 'Please input verification code', trigger: 'blur' },
  //   { len: 6, message: 'Verification code should be 6 characters long', trigger: 'blur' }
  // ]
};
const formRef = ref();
const codeUrl = ref("");
const loading = ref(false);
// 验证码开关
const redirect = ref(undefined);
const isPasswordVisible = ref(false); // 用于切换密码显示/隐藏状态
const isConfirmPasswordVisible = ref(false); // 用于切换密码显示/隐藏状态

const togglePasswordVisibility = () => {
  isPasswordVisible.value = !isPasswordVisible.value;
};


watch(route, (newRoute) => {
  redirect.value = newRoute.query && newRoute.query.redirect;
}, {immediate: true});


function handleSignUp() {
  formRef.value.validate((valid) => {
    if (valid) {
      // 校验通过，执行注册操作
      console.log(registerForm.value);
      onRegister(registerForm.value).then(res => {
        if (res.code === 200) {
          ElMessage.success("注册成功~")
          router.push('/login')
        }
      })
    } else {
      ElMessage.warning('Please fill out the registration information correctly.')
      return false;
    }
  })
}

function onLogo() {
  router.push('/redirect')
}

function onSignIn() {
  router.push('/login')
}

</script>


<style lang='scss' scoped>
* {
  padding: 0;
  margin: 0;
}

.main {
  display: flex;
  width: 100%;
  min-height: 100vh;
  flex-direction: column;
}

.head_logo {
  display: flex;
  justify-content: center;
  cursor: pointer;
  height: 8vh;
  min-height: 60px; // 确保在小屏幕上也有足够高度

  img {
    height: 98%;
    max-height: 50px; // 移动端限制最大高度
  }
}

.center_content {
  flex: 1;
  background-color: #E5EFFF;
  padding: 0vh 4vw; // 使用视口单位，更好的响应式效果

  .center_form {
    margin: 2vh auto;
    height: 56vh;

    .center_content_right {
      background-color: #FFFFFF;
      border-radius: 2%;
      padding: 4vh 5vw 6vh 5vw; // 使用视口单位
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

      .center_content_right_title {
        margin-bottom: 4vh;
        justify-content: center;

        h2 {
          font-size: clamp(18px, 4vw, 24px); // 响应式字体大小
          text-align: center;
          color: #333;
          font-weight: 600;
        }
      }

      .center_content_right_input {
        margin-bottom: 3vh;

        .center_content_right_input_username {
          font-size: clamp(14px, 3vw, 16px);
          color: #333;
          display: block;
          margin-bottom: 1vh;
        }

        :deep(.el-input__inner) {
          font-size: clamp(14px, 3vw, 16px);
        }
      }

      .center_content_right_input_psw {
        font-size: clamp(14px, 3vw, 16px);
        color: #333;
        display: block;
        margin-bottom: 1vh;
      }

      .center_content_right_btn {
        width: 100%;
        margin-top: 4vh;

        :deep(.el-button) {
          font-size: clamp(16px, 3.5vw, 18px);
          height: 48px; // 移动端友好的触摸目标大小
        }
      }

      .center_content_right_forgot {
        margin-top: 3vh;
        justify-content: center;

        .center_content_right_forgot_text {
          text-align: center;
          font-size: clamp(14px, 3vw, 16px);
          color: #0B1386;
          cursor: pointer;

          &:hover {
            text-decoration: underline;
          }
        }
      }

      .center_content_right_register {
        margin-top: 3vh;
        justify-content: center;

        .center_content_right_register_text {
          text-align: center;
          font-size: clamp(13px, 2.8vw, 15px);

          .center_content_right_register_textLeft {
            color: #666;
          }

          .center_content_right_register_textRight {
            color: #0B1386;
            cursor: pointer;
            font-weight: 500;

            &:hover {
              text-decoration: underline;
            }
          }
        }
      }
    }
  }
}

// 移动端特殊优化
@media (max-width: 768px) {
  .head_logo {
    height: 6vh;
    min-height: 50px;

    img {
      max-height: 40px;
    }
  }

  .center_content {
    padding: 2vh 2vw;

    .center_form {
      margin: 2vh auto;

      .center_content_right {
        padding: 3vh 6vw 4vh 6vw;
        border-radius: 12px;

        .center_content_right_title {
          margin-bottom: 3vh;
        }

        .center_content_right_input {
          margin-bottom: 2.5vh;
        }

        .center_content_right_btn {
          margin-top: 3vh;
        }

        .center_content_right_forgot {
          margin-top: 2.5vh;
        }

        .center_content_right_register {
          margin-top: 2.5vh;
        }
      }
    }
  }
}

// 超小屏幕优化（如iPhone SE）
@media (max-width: 375px) {
  .center_content {
    .center_form {
      .center_content_right {
        padding: 2.5vh 4vw 3vh 4vw;
      }
    }
  }
}

// 大屏幕优化
@media (min-width: 1200px) {
  .center_content {
    .center_form {
      .center_content_right {
        padding: 5vh 3vw 6vh 3vw;
        max-width: 540px; // 限制最大宽度
        margin: 0 auto;
      }
    }
  }
}
</style>

<!--<style lang='scss' scoped>-->
<!--* {-->
<!--  padding: 0;-->
<!--  margin: 0;-->
<!--}-->

<!--.main {-->
<!--  display: flex;-->
<!--  width: 100%;-->
<!--  height: 100vh;-->
<!--  flex-direction: column;-->

<!--}-->

<!--.verification-btn {-->
<!--  background-color: #409EFF !important;-->
<!--  border-color: #409EFF !important;-->
<!--  color: #fff !important;-->

<!--  &:disabled {-->
<!--    background-color: #dcdfe6 !important;-->
<!--    border-color: #dcdfe6 !important;-->
<!--    color: #fff !important;-->
<!--  }-->
<!--}-->

<!--.head_logo {-->
<!--  display: flex;-->
<!--  justify-content: center;-->
<!--  //margin-top: 2vh;-->
<!--  //margin-bottom: 2vh;-->
<!--  cursor: pointer;-->
<!--  height: 8vh;-->


<!--  .css-6vb1g2-Wc {-->
<!--    height: 100%;-->
<!--    align-items: center;-->
<!--  }-->
<!--}-->

<!--.center_content {-->
<!--  flex: 1;-->
<!--  background-color: #E5EFFF;-->

<!--  .center_form {-->
<!--    display: flex;-->
<!--    flex-wrap: wrap;-->
<!--    justify-content: center; /* 水平居中 */-->
<!--    margin: 6vh auto;-->
<!--    min-height: 60vh;-->
<!--    //width: 50%;-->
<!--    padding: 0 40px 0 40px;-->
<!--    width: 38%;-->
<!--    background-color: #FFFFFF;-->
<!--    border-radius: 2%;-->
<!--    //左侧表单-->
<!--    .center_content_left, .center_content_right {-->
<!--      .center_content_left_title {-->
<!--        margin-top: 5vh;-->
<!--        justify-content: center;-->

<!--        .center_content_left_title_text {-->
<!--          text-align: center;-->
<!--          margin-top: 2vh;-->
<!--          font-size: 15px;-->
<!--        }-->
<!--      }-->

<!--      // 二维码-->
<!--      .center_content_left_qrcode {-->
<!--        margin-top: 2vh;-->
<!--        justify-content: center;-->
<!--      }-->
<!--    }-->

<!--    // 右侧表单-->
<!--    .center_content_right {-->
<!--      .center_content_right_title {-->
<!--        margin-top: 4vh;-->
<!--        justify-content: center;-->
<!--      }-->

<!--      .center_content_right_input {-->
<!--        margin-top: 2vh;-->

<!--        .center_content_right_input_username {-->
<!--          font-size: 16px;-->
<!--          //margin-bottom: 1vh;-->
<!--        }-->
<!--      }-->

<!--      .center_content_right_input_psw {-->
<!--        margin-top: 1vh;-->
<!--        font-size: 16px;-->
<!--        //margin-bottom: 1vh;-->
<!--      }-->

<!--      //.center_content_right_input_pswBtn {-->
<!--      //  height: calc(var(&#45;&#45;el-input-height, 40px) - 2px)-->
<!--      //}-->

<!--      .center_content_right_btn {-->
<!--        width: 100%;-->
<!--        margin-top: 2vh;-->
<!--      }-->

<!--      .center_content_right_forgot {-->
<!--        margin-top: 2vh;-->
<!--        justify-content: center;-->

<!--        .center_content_right_forgot_text {-->
<!--          text-align: center;-->
<!--          font-size: 16px;-->
<!--          color: #0B1386;-->
<!--        }-->
<!--      }-->

<!--      .center_content_right_register {-->
<!--        margin-top: 2vh;-->
<!--        justify-content: center;-->

<!--        .center_content_right_register_text {-->
<!--          text-align: center;-->
<!--          font-size: 15px;-->
<!--          margin-bottom: 4vh;-->

<!--          .center_content_right_register_textLeft {-->
<!--            color: #000000;-->
<!--          }-->

<!--          .center_content_right_register_textRight {-->
<!--            color: #0B1386;-->
<!--            cursor: pointer;-->
<!--          }-->
<!--        }-->
<!--      }-->
<!--    }-->
<!--  }-->

<!--  //.center_form {-->
<!--  //  display: flex;-->
<!--  //  flex-wrap: wrap;-->
<!--  //  justify-content: center; /* 水平居中 */-->
<!--  //  margin: 6vh auto;-->
<!--  //  min-height: 60vh;-->
<!--  //  width: 50%;-->
<!--  //  background-color: #FFFFFF;-->
<!--  //  border-radius: 2%;-->
<!--  //  //左侧表单-->
<!--  //  .center_content_left, .center_content_right {-->
<!--  //    .center_content_left_title {-->
<!--  //      margin-top: 5vh;-->
<!--  //      justify-content: center;-->
<!--  //-->
<!--  //      .center_content_left_title_text {-->
<!--  //        text-align: center;-->
<!--  //        margin-top: 2vh;-->
<!--  //        font-size: 15px;-->
<!--  //      }-->
<!--  //    }-->
<!--  //-->
<!--  //    // 二维码-->
<!--  //    .center_content_left_qrcode {-->
<!--  //      margin-top: 2vh;-->
<!--  //      justify-content: center;-->
<!--  //    }-->
<!--  //  }-->
<!--  //-->
<!--  //  // 右侧表单-->
<!--  //  .center_content_right {-->
<!--  //    .center_content_right_title {-->
<!--  //      margin-top: 5vh;-->
<!--  //      justify-content: center;-->
<!--  //    }-->
<!--  //    .center_content_right_input {-->
<!--  //      margin-top: 5vh;-->
<!--  //      .center_content_right_input_username {-->
<!--  //        //margin-bottom: 1vh;-->
<!--  //      }-->
<!--  //    }-->
<!--  //    .center_content_right_input_psw {-->
<!--  //      margin-top: 1vh;-->
<!--  //      //margin-bottom: 1vh;-->
<!--  //    }-->
<!--  //    //.center_content_right_input_pswBtn {-->
<!--  //    //  height: calc(var(&#45;&#45;el-input-height, 40px) - 2px)-->
<!--  //    //}-->
<!--  //-->
<!--  //    .center_content_right_btn {-->
<!--  //      width: 100%;-->
<!--  //      margin-top: 3vh;-->
<!--  //    }-->
<!--  //    .center_content_right_forgot {-->
<!--  //      margin-top: 2vh;-->
<!--  //      justify-content: center;-->
<!--  //      .center_content_right_forgot_text {-->
<!--  //        text-align: center;-->
<!--  //        font-size: 15px;-->
<!--  //        color: #0B1386;-->
<!--  //      }-->
<!--  //    }-->
<!--  //    .center_content_right_register {-->
<!--  //      margin-top: 2vh;-->
<!--  //      justify-content: center;-->
<!--  //      .center_content_right_register_text {-->
<!--  //        text-align: center;-->
<!--  //        font-size: 15px;-->
<!--  //        .center_content_right_register_textLeft {-->
<!--  //          color: #000000;-->
<!--  //        }-->
<!--  //        .center_content_right_register_textRight {-->
<!--  //          color: #0B1386;-->
<!--  //          cursor: pointer;-->
<!--  //        }-->
<!--  //      }-->
<!--  //    }-->
<!--  //  }-->
<!--  //}-->

<!--}-->

<!--//.login {-->
<!--//  display: flex;-->
<!--//  justify-content: center;-->
<!--//align-items: center;-->
<!--//height: 100%;-->
<!--//background-image: url("../assets/images/login-background.jpg");-->
<!--//background-size: cover;-->
<!--//}-->
<!--//.title {-->
<!--//  margin: 0px auto 30px auto;-->
<!--//  text-align: center;-->
<!--//  color: #707070;-->
<!--//}-->
<!--//-->
<!--//.login-form {-->
<!--//  border-radius: 6px;-->
<!--//  background: #ffffff;-->
<!--//  width: 400px;-->
<!--//  padding: 25px 25px 5px 25px;-->
<!--//  .el-input {-->
<!--//    height: 40px;-->
<!--//    input {-->
<!--//      height: 40px;-->
<!--//    }-->
<!--//  }-->
<!--//  .input-icon {-->
<!--//    height: 39px;-->
<!--//    width: 14px;-->
<!--//    margin-left: 0px;-->
<!--//  }-->
<!--//}-->
<!--//.login-tip {-->
<!--//  font-size: 13px;-->
<!--//  text-align: center;-->
<!--//  color: #bfbfbf;-->
<!--//}-->
<!--//.login-code {-->
<!--//  width: 33%;-->
<!--//  height: 40px;-->
<!--//  float: right;-->
<!--//  img {-->
<!--//    cursor: pointer;-->
<!--//    vertical-align: middle;-->
<!--//  }-->
<!--//}-->
<!--//.el-login-footer {-->
<!--//  height: 40px;-->
<!--//  line-height: 40px;-->
<!--//  position: fixed;-->
<!--//  bottom: 0;-->
<!--//  width: 100%;-->
<!--//  text-align: center;-->
<!--//  color: #fff;-->
<!--//  font-family: Arial;-->
<!--//  font-size: 12px;-->
<!--//  letter-spacing: 1px;-->
<!--//}-->
<!--//.login-code-img {-->
<!--//  height: 40px;-->
<!--//  padding-left: 12px;-->
<!--//}-->
<!--</style>-->

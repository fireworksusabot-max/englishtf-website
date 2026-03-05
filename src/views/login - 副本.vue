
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
            <el-form ref="loginRef" :model="loginForm" :rules="loginRules">
              <el-row class="center_content_right_title">
                <h2 >Sign in through EnglishTF</h2>
              </el-row>
              <el-form-item class="center_content_right_input"  prop="username">
                <span class="center_content_right_input_username">UserName:</span>
                <el-input v-model="loginForm.username" clearable  placeholder="Please input your username" />
              </el-form-item>
              <el-form-item  prop="password">
                <span class="center_content_right_input_psw">Password:</span>
                <el-input
                    clearable
                    v-model="loginForm.password"
                    :type="isPasswordVisible ? 'text':'password'"
                    placeholder="Please input your password">
                  <template #suffix>
                    <span @click="isPasswordVisible=!isPasswordVisible">
                      <el-icon style="cursor: pointer" v-if="isPasswordVisible"><View /></el-icon>
                      <el-icon style="cursor: pointer" v-if="!isPasswordVisible"><Hide /></el-icon>
                    </span>
                  </template>
                </el-input>
              </el-form-item>
              <!--<a-input-password  class="center_content_right_input_pswBtn" v-model:value="loginForm.password"  placeholder="input password" />-->
              <el-row class="center_content_right_btn">
                <el-button style="width: 100%; font-size: 18px" type="primary" size="large" @click="handleLogin">Sign in</el-button>
              </el-row>
              <el-row class="center_content_right_forgot">
                <div class="center_content_right_forgot_text">Forgot password</div>
              </el-row>
              <el-row class="center_content_right_register">
                <div class="center_content_right_register_text">
                  <span class="center_content_right_register_textLeft">Don't have an account? </span>
                  <span class="center_content_right_register_textRight" @click="onSignUp">Sign up</span></div>
              </el-row>
            </el-form>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import Cookies from "js-cookie";
import { encrypt, decrypt } from "@/utils/jsencrypt";
import useUserStore from '@/store/modules/user'
import { getToken } from '@/utils/auth';

const qrCodetext = ref('https://www.baidu.com/');
const userStore = useUserStore()
const route = useRoute();
const router = useRouter();
const { proxy } = getCurrentInstance();

const loginForm = ref({
  // username: "admin",
  // password: "admin123",
  username: "",
  password: "",
  rememberMe: false,
  code: "",
  uuid: ""
});

const loginRules = {
  username: [{ required: true, trigger: "blur", message: "Please input your username" }],
  password: [{ required: true, trigger: "blur", message: "Please input your password" }],
  code: [{ required: true, trigger: "change", message: "请输入验证码" }]
};

const codeUrl = ref("");
const loading = ref(false);
// 验证码开关
const captchaEnabled = ref(true);
// 注册开关
const register = ref(true);
const redirect = ref(undefined);
const isPasswordVisible = ref(false); // 用于切换密码显示/隐藏状态



watch(route, (newRoute) => {
  redirect.value = newRoute.query && newRoute.query.redirect;
}, { immediate: true });


function handleLogin() {
  proxy.$refs.loginRef.validate(valid => {
    if (valid) {
      loading.value = true;
      // 勾选了需要记住密码设置在 cookie 中设置记住用户名和密码
      if (loginForm.value.rememberMe) {
        Cookies.set("username", loginForm.value.username, { expires: 30 });
        Cookies.set("password", encrypt(loginForm.value.password), { expires: 30 });
        Cookies.set("rememberMe", loginForm.value.rememberMe, { expires: 30 });
      } else {
        // 否则移除
        Cookies.remove("username");
        Cookies.remove("password");
        Cookies.remove("rememberMe");
      }
      // 调用action的登录方法
      userStore.login(loginForm.value).then(() => {
        const query = route.query;
        const otherQueryParams = Object.keys(query).reduce((acc, cur) => {
          if (cur !== "redirect") {
            acc[cur] = query[cur];
          }
          return acc;
        }, {});
        userStore.getInfo().then(res=>{
          if (res.code === 200) {
            if (res.roles.includes("root")) {
              // 普通管理员
              window.location.href = "/root";
            } else if (res.roles.includes("student")) {
              // 学生
              window.location.href = "/student";
            } else if (res.roles.includes("teacher")) {
              // 教师
              window.location.href = "/teacher";
            } else if (res.roles.includes("admin")) {
              // 系统超级管理员
              window.location.href = "/admin";
            }
          }
        })
        router.push({ path: redirect.value || "/", query: otherQueryParams });
      }).catch(() => {
        loading.value = false;
        // 重新获取验证码
        if (captchaEnabled.value) {
          getCode();
        }
      });
    }
  });
}

function onLogo() {
  router.push('/redirect')
}

function onSignUp() {
  router.push('/register')
}

function getCookie() {
  const username = Cookies.get("username");
  const password = Cookies.get("password");
  const rememberMe = Cookies.get("rememberMe");
  loginForm.value = {
    username: username === undefined ? loginForm.value.username : username,
    password: password === undefined ? loginForm.value.password : decrypt(password),
    rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
  };
}

getCookie();
</script>

<style lang='scss' scoped>
* {
  padding: 0;
  margin: 0;
}
.main {
  display: flex;
  width: 100%;
  height: 100vh;
  flex-direction: column;

}
.head_logo {
  display: flex;
  justify-content: center;
  //margin-top: 2vh;
  //margin-bottom: 2vh;
  cursor: pointer;
  height: 8vh;


  .css-6vb1g2-Wc{
    height: 100%;
    align-items: center;
  }
}

.center_content {
  flex: 1;
  background-color: #E5EFFF;

  .center_form {
    display: flex;
    flex-wrap: wrap;
    justify-content: center; /* 水平居中 */
    margin: 6vh auto;
    min-height: 60vh;
    //width: 50%;
    padding: 0 40px 0 40px;
    width: 35%;
    background-color: #FFFFFF;
    border-radius: 2%;
    //左侧表单
    .center_content_left, .center_content_right {
      .center_content_left_title {
        margin-top: 5vh;
        justify-content: center;

        .center_content_left_title_text {
          text-align: center;
          margin-top: 2vh;
          font-size: 15px;
        }
      }

      // 二维码
      .center_content_left_qrcode {
        margin-top: 2vh;
        justify-content: center;
      }
    }

    // 右侧表单
    .center_content_right {
      .center_content_right_title {
        margin-top: 5vh;
        justify-content: center;
      }
      .center_content_right_input {
        margin-top: 5vh;
        .center_content_right_input_username {
          font-size: 16px;
          //margin-bottom: 1vh;
        }
      }
      .center_content_right_input_psw {
        margin-top: 1vh;
        font-size: 16px;
        //margin-bottom: 1vh;
      }
      //.center_content_right_input_pswBtn {
      //  height: calc(var(--el-input-height, 40px) - 2px)
      //}

      .center_content_right_btn {
        width: 100%;
        margin-top: 3vh;
      }
      .center_content_right_forgot {
        margin-top: 2vh;
        justify-content: center;
        .center_content_right_forgot_text {
          text-align: center;
          font-size: 16px;
          color: #0B1386;
        }
      }
      .center_content_right_register {
        margin-top: 2vh;
        justify-content: center;
        .center_content_right_register_text {
          text-align: center;
          font-size: 15px;
          .center_content_right_register_textLeft {
            color: #000000;
          }
          .center_content_right_register_textRight {
            color: #0B1386;
            cursor: pointer;
          }
        }
      }
    }
  }

  //.center_form {
  //  display: flex;
  //  flex-wrap: wrap;
  //  justify-content: center; /* 水平居中 */
  //  margin: 6vh auto;
  //  min-height: 60vh;
  //  width: 50%;
  //  background-color: #FFFFFF;
  //  border-radius: 2%;
  //  //左侧表单
  //  .center_content_left, .center_content_right {
  //    .center_content_left_title {
  //      margin-top: 5vh;
  //      justify-content: center;
  //
  //      .center_content_left_title_text {
  //        text-align: center;
  //        margin-top: 2vh;
  //        font-size: 15px;
  //      }
  //    }
  //
  //    // 二维码
  //    .center_content_left_qrcode {
  //      margin-top: 2vh;
  //      justify-content: center;
  //    }
  //  }
  //
  //  // 右侧表单
  //  .center_content_right {
  //    .center_content_right_title {
  //      margin-top: 5vh;
  //      justify-content: center;
  //    }
  //    .center_content_right_input {
  //      margin-top: 5vh;
  //      .center_content_right_input_username {
  //        //margin-bottom: 1vh;
  //      }
  //    }
  //    .center_content_right_input_psw {
  //      margin-top: 1vh;
  //      //margin-bottom: 1vh;
  //    }
  //    //.center_content_right_input_pswBtn {
  //    //  height: calc(var(--el-input-height, 40px) - 2px)
  //    //}
  //
  //    .center_content_right_btn {
  //      width: 100%;
  //      margin-top: 3vh;
  //    }
  //    .center_content_right_forgot {
  //      margin-top: 2vh;
  //      justify-content: center;
  //      .center_content_right_forgot_text {
  //        text-align: center;
  //        font-size: 15px;
  //        color: #0B1386;
  //      }
  //    }
  //    .center_content_right_register {
  //      margin-top: 2vh;
  //      justify-content: center;
  //      .center_content_right_register_text {
  //        text-align: center;
  //        font-size: 15px;
  //        .center_content_right_register_textLeft {
  //          color: #000000;
  //        }
  //        .center_content_right_register_textRight {
  //          color: #0B1386;
  //          cursor: pointer;
  //        }
  //      }
  //    }
  //  }
  //}

}

//.login {
//  display: flex;
//  justify-content: center;
//align-items: center;
//height: 100%;
//background-image: url("../assets/images/login-background.jpg");
//background-size: cover;
//}
//.title {
//  margin: 0px auto 30px auto;
//  text-align: center;
//  color: #707070;
//}
//
//.login-form {
//  border-radius: 6px;
//  background: #ffffff;
//  width: 400px;
//  padding: 25px 25px 5px 25px;
//  .el-input {
//    height: 40px;
//    input {
//      height: 40px;
//    }
//  }
//  .input-icon {
//    height: 39px;
//    width: 14px;
//    margin-left: 0px;
//  }
//}
//.login-tip {
//  font-size: 13px;
//  text-align: center;
//  color: #bfbfbf;
//}
//.login-code {
//  width: 33%;
//  height: 40px;
//  float: right;
//  img {
//    cursor: pointer;
//    vertical-align: middle;
//  }
//}
//.el-login-footer {
//  height: 40px;
//  line-height: 40px;
//  position: fixed;
//  bottom: 0;
//  width: 100%;
//  text-align: center;
//  color: #fff;
//  font-family: Arial;
//  font-size: 12px;
//  letter-spacing: 1px;
//}
//.login-code-img {
//  height: 40px;
//  padding-left: 12px;
//}
</style>

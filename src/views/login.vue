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
            } else if (res.roles.includes("tutor")) {
              // 助教
              window.location.href = "/tutor";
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

<template>
  <div class="main">
    <!--页眉-->
    <div class="head_logo" @click="onLogo">
      <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 98%"/>
    </div>
    <!--正文-->
    <div class="center_content">
      <el-row class="center_form" justify="center">
        <!-- 使用响应式栅格系统 -->
        <!--<el-col :xs="22" :sm="18" :md="12" :lg="8" :xl="6">-->
        <el-col :span="24">
          <div class="center_content_right">
            <el-form ref="loginRef" :model="loginForm" :rules="loginRules">
              <el-row class="center_content_right_title">
                <h2>Sign in through EnglishTF</h2>
              </el-row>
              <el-form-item class="center_content_right_input" prop="username">
                <span class="center_content_right_input_username">UserName:</span>
                <el-input v-model="loginForm.username" clearable placeholder="Please input your username" />
              </el-form-item>
              <el-form-item prop="password">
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
              <el-row class="center_content_right_btn">
                <el-button style="width: 100%;" type="primary" size="large" @click="handleLogin">Sign in</el-button>
              </el-row>
              <el-row class="center_content_right_forgot">
                <div class="center_content_right_forgot_text">Forgot password</div>
              </el-row>
              <el-row class="center_content_right_register">
                <div class="center_content_right_register_text">
                  <span class="center_content_right_register_textLeft">Don't have an account? </span>
                  <span class="center_content_right_register_textRight" @click="onSignUp">Sign up</span>
                </div>
              </el-row>
            </el-form>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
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
  padding: 2vh 4vw; // 使用视口单位，更好的响应式效果

  .center_form {
    margin: 4vh auto;
    min-height: 60vh;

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

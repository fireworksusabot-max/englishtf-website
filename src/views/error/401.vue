<template>
  <div class="errPage-container">
    <el-button icon="arrow-left" class="pan-back-btn" @click="back">
      Go Back
    </el-button>
    <div class="error-content">
      <div class="text-section">
        <h1 class="text-jumbo text-ginormous">
          401 Error!
        </h1>
        <h2 class="subtitle">Access Denied!</h2>
        <h6 class="description">Sorry, you don't have permission to access this page. Please avoid any unauthorized actions! You can return to the main page.</h6>
        <ul class="list-unstyled">
          <li class="link-type">
            <router-link to="/">
              Back to Home
            </router-link>
          </li>
        </ul>
      </div>
      <div class="image-section">
        <img :src="errGif" class="error-image" alt="Access denied illustration">
      </div>
    </div>
  </div>
</template>

<script setup>
import errImage from "@/assets/401_images/401.gif";

let { proxy } = getCurrentInstance();

const errGif = ref(errImage + "?" + +new Date());

function back() {
  if (proxy.$route.query.noGoBack) {
    proxy.$router.push({ path: "/" });
  } else {
    proxy.$router.go(-1);
  }
}
</script>

<style lang="scss" scoped>
.errPage-container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;

  .pan-back-btn {
    background: #008489;
    color: #fff;
    border: none !important;
    margin-bottom: 30px;
    padding: 12px 24px;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    align-self: flex-start;

    &:hover {
      background: #006b6f;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 132, 137, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .error-content {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 40px;

    .text-section {
      flex: 1;
      max-width: 400px;

      .text-jumbo {
        font-size: 48px;
        font-weight: 700;
        color: #484848;
        margin-bottom: 20px;
        line-height: 1.2;
      }

      .subtitle {
        font-size: 24px;
        color: #666;
        margin-bottom: 15px;
        font-weight: 500;
      }

      .description {
        font-size: 16px;
        color: #777;
        line-height: 1.5;
        margin-bottom: 25px;
        font-weight: normal;
      }

      .list-unstyled {
        font-size: 16px;
        list-style: none;
        padding: 0;

        li {
          padding-bottom: 8px;
        }

        a {
          color: #008489;
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 4px;
          transition: all 0.3s ease;
          display: inline-block;

          &:hover {
            background: #008489;
            color: #fff;
            transform: translateY(-1px);
          }
        }
      }
    }

    .image-section {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;

      .error-image {
        max-width: 100%;
        height: auto;
        max-height: 400px;
        object-fit: contain;
      }
    }
  }
}

// 平板设备
@media (max-width: 768px) {
  .errPage-container {
    padding: 15px;

    .pan-back-btn {
      font-size: 15px;
      padding: 10px 20px;
      margin-bottom: 25px;
    }

    .error-content {
      flex-direction: column;
      text-align: center;
      gap: 30px;

      .text-section {
        .text-jumbo {
          font-size: 36px;
          margin-bottom: 15px;
        }

        .subtitle {
          font-size: 20px;
          margin-bottom: 12px;
        }

        .description {
          font-size: 15px;
          margin-bottom: 20px;
        }

        .list-unstyled {
          font-size: 15px;

          a {
            padding: 10px 20px;
          }
        }
      }

      .image-section {
        .error-image {
          max-height: 300px;
        }
      }
    }
  }
}

// 手机设备
@media (max-width: 480px) {
  .errPage-container {
    padding: 10px;

    .pan-back-btn {
      font-size: 14px;
      padding: 8px 16px;
      margin-bottom: 20px;
    }

    .error-content {
      gap: 20px;

      .text-section {
        .text-jumbo {
          font-size: 28px;
          margin-bottom: 12px;
        }

        .subtitle {
          font-size: 18px;
          margin-bottom: 10px;
        }

        .description {
          font-size: 14px;
          margin-bottom: 15px;
          line-height: 1.4;
        }

        .list-unstyled {
          font-size: 14px;

          a {
            padding: 8px 16px;
          }
        }
      }

      .image-section {
        .error-image {
          max-height: 200px;
        }
      }
    }
  }
}

// 小屏手机
@media (max-width: 375px) {
  .errPage-container {
    .error-content {
      .text-section {
        .text-jumbo {
          font-size: 24px;
        }

        .subtitle {
          font-size: 16px;
        }

        .description {
          font-size: 13px;
        }

        .list-unstyled {
          font-size: 13px;

          a {
            padding: 6px 12px;
          }
        }
      }

      .image-section {
        .error-image {
          max-height: 150px;
        }
      }
    }
  }
}

// 超小屏设备
@media (max-width: 320px) {
  .errPage-container {
    .error-content {
      .text-section {
        .text-jumbo {
          font-size: 20px;
        }

        .subtitle {
          font-size: 14px;
        }

        .description {
          font-size: 12px;
        }
      }
    }
  }
}
</style>

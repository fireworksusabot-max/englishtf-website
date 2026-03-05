<template>
  <div class="wscn-http404-container">
    <div class="wscn-http404">
      <div class="pic-404">
        <img class="pic-404__parent" src="@/assets/404_images/404.png" alt="404">
        <img class="pic-404__child left" src="@/assets/404_images/404_cloud.png" alt="404 cloud">
        <img class="pic-404__child mid" src="@/assets/404_images/404_cloud.png" alt="404 cloud">
        <img class="pic-404__child right" src="@/assets/404_images/404_cloud.png" alt="404 cloud">
      </div>
      <div class="bullshit">
        <div class="bullshit__oops">
          404 Error!
        </div>
        <div class="bullshit__headline">
          {{ message }}
        </div>
        <div class="bullshit__info">
          Sorry, the page you are looking for does not exist. Try checking the URL for errors, then hit the refresh button on your browser or try to find something else in our app.
        </div>
        <router-link to="/index" class="bullshit__return-home">
          Back to Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>

let message = computed(() => {
  return 'Page Not Found!'
})
</script>

<style lang="scss" scoped>
.wscn-http404-container{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  background: #f8f9fa;
}

.wscn-http404 {
  position: relative;
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  .pic-404 {
    position: relative;
    width: 100%;
    max-width: 600px;
    margin-bottom: 30px;

    &__parent {
      width: 100%;
      height: auto;
    }

    &__child {
      position: absolute;

      &.left {
        width: 13.3%; // 80px相对于600px
        top: 2.8%;
        left: 36.7%;
        opacity: 0;
        animation-name: cloudLeft;
        animation-duration: 2s;
        animation-timing-function: linear;
        animation-fill-mode: forwards;
        animation-delay: 1s;
      }

      &.mid {
        width: 7.7%; // 46px相对于600px
        top: 1.7%;
        left: 70%;
        opacity: 0;
        animation-name: cloudMid;
        animation-duration: 2s;
        animation-timing-function: linear;
        animation-fill-mode: forwards;
        animation-delay: 1.2s;
      }

      &.right {
        width: 10.3%; // 62px相对于600px
        top: 16.7%;
        left: 83.3%;
        opacity: 0;
        animation-name: cloudRight;
        animation-duration: 2s;
        animation-timing-function: linear;
        animation-fill-mode: forwards;
        animation-delay: 1s;
      }

      @keyframes cloudLeft {
        0% {
          top: 2.8%;
          left: 36.7%;
          opacity: 0;
        }
        20% {
          top: 5.5%;
          left: 31.3%;
          opacity: 1;
        }
        80% {
          top: 13.5%;
          left: 15.3%;
          opacity: 1;
        }
        100% {
          top: 16.2%;
          left: 10%;
          opacity: 0;
        }
      }

      @keyframes cloudMid {
        0% {
          top: 1.7%;
          left: 70%;
          opacity: 0;
        }
        20% {
          top: 6.7%;
          left: 60%;
          opacity: 1;
        }
        70% {
          top: 21.7%;
          left: 30%;
          opacity: 1;
        }
        100% {
          top: 26.7%;
          left: 20%;
          opacity: 0;
        }
      }

      @keyframes cloudRight {
        0% {
          top: 16.7%;
          left: 83.3%;
          opacity: 0;
        }
        20% {
          top: 20%;
          left: 76.7%;
          opacity: 1;
        }
        80% {
          top: 30%;
          left: 56.7%;
          opacity: 1;
        }
        100% {
          top: 33.3%;
          left: 50%;
          opacity: 0;
        }
      }
    }
  }

  .bullshit {
    position: relative;
    width: 100%;
    max-width: 400px;
    padding: 0 20px;

    &__oops {
      font-size: 28px;
      font-weight: bold;
      line-height: 1.2;
      color: #1482f0;
      opacity: 0;
      margin-bottom: 20px;
      animation-name: slideUp;
      animation-duration: 0.5s;
      animation-fill-mode: forwards;
    }

    &__headline {
      font-size: 18px;
      line-height: 1.3;
      color: #222;
      font-weight: bold;
      opacity: 0;
      margin-bottom: 15px;
      animation-name: slideUp;
      animation-duration: 0.5s;
      animation-delay: 0.1s;
      animation-fill-mode: forwards;
    }

    &__info {
      font-size: 14px;
      line-height: 1.5;
      color: #666;
      opacity: 0;
      margin-bottom: 30px;
      animation-name: slideUp;
      animation-duration: 0.5s;
      animation-delay: 0.2s;
      animation-fill-mode: forwards;
    }

    &__return-home {
      display: inline-block;
      width: 120px;
      height: 44px;
      background: #1482f0;
      border-radius: 22px;
      text-align: center;
      color: #ffffff;
      opacity: 0;
      font-size: 16px;
      line-height: 44px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.3s ease;
      animation-name: slideUp;
      animation-duration: 0.5s;
      animation-delay: 0.3s;
      animation-fill-mode: forwards;

      &:hover {
        background: #0d6efd;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(20, 130, 240, 0.3);
      }

      &:active {
        transform: translateY(0);
      }
    }

    @keyframes slideUp {
      0% {
        transform: translateY(30px);
        opacity: 0;
      }
      100% {
        transform: translateY(0);
        opacity: 1;
      }
    }
  }
}

// 平板设备
@media (max-width: 768px) {
  .wscn-http404-container {
    padding: 15px;
  }

  .wscn-http404 {
    .pic-404 {
      max-width: 500px;
      margin-bottom: 25px;
    }

    .bullshit {
      max-width: 350px;

      &__oops {
        font-size: 24px;
        margin-bottom: 15px;
      }

      &__headline {
        font-size: 16px;
        margin-bottom: 12px;
      }

      &__info {
        font-size: 13px;
        margin-bottom: 25px;
      }

      &__return-home {
        width: 110px;
        height: 40px;
        line-height: 40px;
        font-size: 15px;
      }
    }
  }
}

// 手机设备
@media (max-width: 480px) {
  .wscn-http404-container {
    padding: 10px;
  }

  .wscn-http404 {
    .pic-404 {
      max-width: 300px;
      margin-bottom: 20px;
    }

    .bullshit {
      max-width: 280px;
      padding: 0 10px;

      &__oops {
        font-size: 20px;
        margin-bottom: 12px;
      }

      &__headline {
        font-size: 14px;
        margin-bottom: 10px;
      }

      &__info {
        font-size: 12px;
        margin-bottom: 20px;
      }

      &__return-home {
        width: 100px;
        height: 36px;
        line-height: 36px;
        font-size: 14px;
      }
    }
  }
}

// 小屏手机
@media (max-width: 375px) {
  .wscn-http404 {
    .pic-404 {
      max-width: 250px;
    }

    .bullshit {
      max-width: 250px;

      &__oops {
        font-size: 18px;
      }

      &__headline {
        font-size: 13px;
      }

      &__info {
        font-size: 11px;
      }

      &__return-home {
        width: 90px;
        height: 32px;
        line-height: 32px;
        font-size: 13px;
      }
    }
  }
}
</style>

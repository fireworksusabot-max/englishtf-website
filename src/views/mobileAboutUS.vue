<template>
  <div class="mobile-about-us">
    <div class="hero-image">
      <img src="@/assets/images/visitor/About_us.jpg" />
      <div class="hero-overlay"></div>
    </div>

    <!-- 移动端_关于我们介绍_START -->
    <div class="about-content">
      
      <!-- Mission Statement -->
      <div class="mission-section">
        <h1 class="main-title">Our Mission</h1>
        <p class="mission-text">
          To ignite a passion for English learning through 
          <span class="highlight">reading</span>, 
          <span class="highlight">discovery</span>, and 
          <span class="highlight">growth</span>.
        </p>
      </div>

      <!-- Core Values -->
      <div class="values-section">
        <div class="value-item">
          <div class="icon-box color-1">
            <el-icon><Reading /></el-icon>
          </div>
          <div class="text-box">
            <h3>Quality Content</h3>
            <p>Over 10,000 curated articles covering history, science, nature, and more.</p>
          </div>
        </div>

        <div class="value-item">
          <div class="icon-box color-2">
            <el-icon><DataAnalysis /></el-icon>
          </div>
          <div class="text-box">
            <h3>Smart Tracking</h3>
            <p>Personalized libraries and progress tracking for every student.</p>
          </div>
        </div>

        <div class="value-item">
          <div class="icon-box color-3">
            <el-icon><UserFilled /></el-icon>
          </div>
          <div class="text-box">
            <h3>Teacher Support</h3>
            <p>Powerful tools for class management and homework assignment.</p>
          </div>
        </div>
      </div>

      <!-- Story/Description -->
      <div class="story-section">
        <h2>Why EnglishTF?</h2>
        <p>
          We believe that every student learns differently. That's why we created a platform that adapts to individual reading levels and interests. 
        </p>
        <p>
          From interactive vocabulary games to comprehensive reading comprehension analytics, EnglishTF is your companion in the journey to English fluency.
        </p>
      </div>

      <!-- Contact Section -->
      <div class="contact-section">
        <div class="contact-card">
          <div class="contact-header">
            <el-icon><Message /></el-icon>
            <span>Get in Touch</span>
          </div>
          <p>Have questions or suggestions? We'd love to hear from you.</p>
          <a href="mailto:EnglishTFChina@gmail.com" class="contact-email">EnglishTFChina@gmail.com</a>
        </div>
      </div>

      <div class="footer-note">
        © 2024 EnglishTF. All rights reserved.
      </div>

    </div>
    <!-- 移动端_关于我们介绍_END -->
  </div>
</template>

<script setup>
import { 
  Reading, 
  DataAnalysis, 
  UserFilled, 
  Message 
} from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.mobile-about-us {
  background-color: #f8f9fa;
  min-height: 100%;
  padding-bottom: 40px;
}

.hero-image {
  position: relative;
  width: 100%;
  
  img {
    width: 100%;
    display: block;
    object-fit: cover;
  }

  .hero-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 60px;
    background: linear-gradient(to top, #f8f9fa, transparent);
  }
}

.about-content {
  padding: 0 24px;
  position: relative;
  top: -20px; /* Overlap effect */
}

.mission-section {
  text-align: center;
  margin-bottom: 40px;
  
  .main-title {
    font-family: 'Arial Black', sans-serif;
    font-size: 28px;
    color: #2c3e50;
    text-transform: uppercase;
    margin-bottom: 16px;
    letter-spacing: -1px;
  }

  .mission-text {
    font-family: "Georgia", serif;
    font-size: 18px;
    line-height: 1.6;
    color: #555;
    font-style: italic;

    .highlight {
      color: #04397B;
      font-weight: 600;
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background-color: rgba(4, 57, 123, 0.2);
      }
    }
  }
}

.values-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

.value-item {
  background: #fff;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.04);
  transition: transform 0.2s;

  &:active {
    transform: scale(0.98);
  }

  .icon-box {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;

    &.color-1 { background-color: #e8f4ff; color: #409EFF; }
    &.color-2 { background-color: #f0f9eb; color: #67C23A; }
    &.color-3 { background-color: #fdf6ec; color: #E6A23C; }
  }

  .text-box {
    h3 {
      margin: 0 0 6px 0;
      font-size: 16px;
      font-weight: 700;
      color: #303133;
    }
    p {
      margin: 0;
      font-size: 13px;
      color: #909399;
      line-height: 1.5;
    }
  }
}

.story-section {
  margin-bottom: 40px;
  padding: 0 10px;

  h2 {
    font-size: 22px;
    font-weight: 800;
    color: #2c3e50;
    margin-bottom: 16px;
    position: relative;
    display: inline-block;
    
    &::before {
      content: '';
      position: absolute;
      left: -12px;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 20px;
      background-color: #04397B;
      border-radius: 2px;
    }
  }

  p {
    font-size: 15px;
    color: #606266;
    line-height: 1.8;
    margin-bottom: 16px;
    text-align: justify;
  }
}

.contact-section {
  margin-bottom: 30px;
}

.contact-card {
  background: linear-gradient(135deg, #04397B 0%, #0652a8 100%);
  border-radius: 24px;
  padding: 30px;
  color: #fff;
  text-align: center;
  box-shadow: 0 10px 30px rgba(4, 57, 123, 0.2);

  .contact-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-bottom: 12px;
    font-size: 18px;
    font-weight: 700;
  }

  p {
    font-size: 14px;
    opacity: 0.9;
    margin-bottom: 20px;
    line-height: 1.5;
  }

  .contact-email {
    display: inline-block;
    background-color: rgba(255,255,255,0.15);
    padding: 10px 20px;
    border-radius: 50px;
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    font-size: 14px;
    backdrop-filter: blur(5px);
    transition: background-color 0.2s;

    &:active {
      background-color: rgba(255,255,255,0.25);
    }
  }
}

.footer-note {
  text-align: center;
  font-size: 12px;
  color: #c0c4cc;
  margin-top: 20px;
}
</style>
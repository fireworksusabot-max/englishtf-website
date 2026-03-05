<!--
  TEST:
    完成移动端文章列表渲染
-->
<template>
  <div class="app-container">
    <!-- 头部 -->
    <el-header
        :class="['app-header', { 'mobile-header': isMobile }]"
        height="auto"
    >
      <el-row align="middle" class="header-content">
        <!-- PC端显示完整logo和导航 -->
        <template v-if="isDesktop">
          <el-col :span="2">
            <div class="logo">
              <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%; width: 100%; cursor: pointer"
                   @click="onLogo"/>
            </div>
          </el-col>
          <el-col :span="12">
            <a-menu
                :items="leftTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="header_menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"/>
          </el-col>
          <el-col :span="10">
            <el-row style="height: 100%; width: 100%">
              <!--页眉_顶部栏_右侧_Class Task -->
              <el-col :span="19">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
        <span style="display: flex; align-items: center; margin-right: 16px; cursor: pointer;" @click="onMessage">
          <el-badge is-dot>
            <img src="@/assets/images/student/icon/message.png" style="width: 25px;"/>
            <span style="font-size: 18px; margin-left: 8px;">Message</span>
          </el-badge>
        </span>

                  <span style="display: flex; align-items: center; margin-right: 16px; cursor: pointer;"
                        @click="onCode">
          <el-badge is-dot>
            <img src="@/assets/images/student/icon/code.png" style="width: 28px;"/>
            <span style="font-size: 18px; margin-left: 8px;">Join</span>
          </el-badge>
        </span>

                  <span style="display: flex; align-items: center; cursor: pointer; font-size: 18px;"
                        @click="onAboutUs">
          <img src="@/assets/images/student/icon/about_us.png" style="width: 25px; margin-right: 8px;"/>
          About us
        </span>
                </div>
              </el-col>

              <!--页眉_顶部栏_右侧_用户头像 -->
              <el-col :span="5">
                <div class="avatar-container"
                     style="display: flex; align-items: center; height: 100%; justify-content: flex-end; padding-right: 10px;">
                  <!-- 下拉菜单 -->
                  <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
                    <div class="avatar-wrapper" style="display: flex; align-items: center; cursor: pointer;">
                      <img class="user-avatar logo" :src="userStore.avatar"
                           style="width: 32px; height: 32px; border-radius: 50%;"/>
                      <el-icon style="margin-left: 6px;">
                        <caret-bottom/>
                      </el-icon>
                    </div>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <router-link to="/student/profile">
                          <el-dropdown-item>个人中心</el-dropdown-item>
                        </router-link>
                        <el-dropdown-item command="logout" divided>
                          <span>退出登录</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-col>
            </el-row>
          </el-col>
        </template>

        <!-- 平板端显示适配的logo和导航 -->
        <template v-else-if="isTablet">
          <el-col :span="3">
            <div class="logo">
              <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%; width: 100%; cursor: pointer"
                   @click="onLogo"/>
            </div>
          </el-col>
          <el-col :span="10">
            <a-menu
                :items="leftTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="header_menu tablet-menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem"/>
          </el-col>
          <el-col :span="11">
            <el-row style="height: 100%; width: 100%">
              <!--页眉_顶部栏_右侧_Class Task -->
              <el-col :span="20">
                <div style="display: flex; align-items: center; height: 100%; justify-content: flex-end;">
        <span style="display: flex; align-items: center; margin-right: 12px; cursor: pointer;" @click="onMessage">
          <el-badge is-dot>
            <img src="@/assets/images/student/icon/message.png" style="width: 22px;"/>
            <span style="font-size: 16px; margin-left: 6px;">Message</span>
          </el-badge>
        </span>

                  <span style="display: flex; align-items: center; margin-right: 12px; cursor: pointer;"
                        @click="onCode">
          <el-badge is-dot>
            <img src="@/assets/images/student/icon/code.png" style="width: 24px;"/>
            <span style="font-size: 16px; margin-left: 6px;">Join</span>
          </el-badge>
        </span>

                  <span style="display: flex; align-items: center; cursor: pointer; font-size: 16px;"
                        @click="onAboutUs">
          <img src="@/assets/images/student/icon/about_us.png" style="width: 22px; margin-right: 6px;"/>
          About us
        </span>
                </div>
              </el-col>

              <!--页眉_顶部栏_右侧_用户头像 -->
              <el-col :span="4">
                <div class="avatar-container"
                     style="display: flex; align-items: center; height: 100%; justify-content: flex-end; padding-right: 10px;">
                  <!-- 下拉菜单 -->
                  <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
                    <div class="avatar-wrapper" style="display: flex; align-items: center; cursor: pointer;">
                      <img class="user-avatar logo" :src="userStore.avatar"
                           style="width: 30px; height: 30px; border-radius: 50%;"/>
                      <el-icon style="margin-left: 6px;">
                        <caret-bottom/>
                      </el-icon>
                    </div>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <router-link to="/student/profile">
                          <el-dropdown-item>个人中心</el-dropdown-item>
                        </router-link>
                        <el-dropdown-item command="logout" divided>
                          <span>退出登录</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-col>
            </el-row>
          </el-col>
        </template>

        <!-- 移动端显示简化版 -->
        <template v-else>
          <el-col :span="4">
            <div class="mobile-logo">
              <img src="@/assets/logo/EnglishTF_logo.svg" style="height: 100%; width: 100%; cursor: pointer"
                   @click="onLogo"/>
            </div>
          </el-col>
          <el-col :span="16">
            <a-menu
                :items="mobileTabsValue"
                :selectedKeys="leftSelectedKeys"
                class="right_header_menu"
                mode="horizontal"
                theme="light"
                @click="onLeftItem">
              <template #itemRender="{ item }">
    <span style="display: flex; align-items: center;">
      <el-badge v-if="item.hasBadge" is-dot>
        <span>{{ item.label }}</span>
      </el-badge>
      <span v-else>{{ item.label }}</span>
    </span>
              </template>
            </a-menu>
          </el-col>
          <!--页眉_顶部栏_右侧_用户头像 -->
          <el-col :span="4">
            <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
              <div class="avatar-wrapper" style="display: flex; align-items: center; cursor: pointer;">
                <img class="mobile-user-avatar mobile-logo" :src="userStore.avatar"
                     style="width: 32px; height: 32px; border-radius: 50%;"/>
                <el-icon style="margin-left: 6px;">
                  <caret-bottom/>
                </el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <router-link to="/student/profile">
                    <el-dropdown-item>个人中心</el-dropdown-item>
                  </router-link>
                  <el-dropdown-item command="logout" divided>
                    <span>退出登录</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <!--</div>-->
          </el-col>
        </template>
      </el-row>
    </el-header>

    <!-- 内容主体 -->
    <el-main class="app-main">
      <!--背景图和搜索框容器_START-->
      <div class="header-image-container">
        <img v-if="!isOpenDialog" class="header-background-image" src="@/assets/images/student/home_header.png"/>
        <!--搜索框_START-->
        <div class="search-container">
          <el-input
              v-model="keyword"
              class="header_topbar_search_input"
              clearable
              placeholder="Please Input"
              size="large"
              @input="autoCompletion">
            <template #append>
              <el-icon style="cursor: pointer" @click="onSearch(keyword)">
                <Search/>
              </el-icon>
            </template>
          </el-input>
        </div>
        <!--搜索框_END-->
      </div>
      <!--背景图和搜索框容器_END-->

      <a-row v-if="!isOpenDialog">

        <a-col
            :xs="{ span: 24, offset: 0 }"
            :sm="{ span: 24, offset: 0 }"
            :md="{ span: 14, offset: 1 }"
            :lg="{ span: 14, offset: 5 }"
            :xl="{ span: 11, offset: 5 }"
            :style="isMobile ? 'padding: 0 15px; margin-bottom: 20px;' : isTablet ? 'padding: 0; margin-right: 6px; margin-bottom: 20px;' : 'padding-left: 3vw'"
        >
          <!--文章tab-->
          <a-tabs
              v-if="!isShowSearchArticleResult"
              v-model:activeKey="activeKey"
              :style="{ height: '200px', width: '100%' }"
              :size="isMobile ? 'default' : isTablet ? 'default' : 'large'"
              :class="{ 'mobile-tabs': isMobile, 'tablet-tabs': isTablet }"
              tab-position="top"
              @tabClick="tabClick"
          >
            <!-- 普通文章分类tabs -->
            <a-tab-pane v-for="(item,index) in tabsValue" :key="item.articleTypeId" :tab="`${item.articleTypeName}`">
              <!--PC_正文文章列表_START-->
              <a-list
                  v-if="isDesktop"
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item v-if="!isShowSearchArticleResult" style="padding: 0">
                    <img
                        :src="item.articleCover"
                        alt="logo"
                        :width="isMobile ? '120' : '272'"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta
                          :description="item.articleIntroduction"
                          style="margin-left: 5px"
                      >
                        <template #title>
                          <!--<h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>-->
                          <div style="cursor:pointer;" @click="onClickArticle(item)" v-html="item.articleTitle"></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                  <a-list-item v-if="isShowSearchArticleResult">
                    <img
                        :src="item.articleCover"
                        alt="logo"
                        :width="isMobile ? '120' : '272'"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta
                          :description="item.highlightArticleIntroduction"
                          style="margin-left: 5px"
                      >
                        <template #title>
                          <!--<h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>-->
                          <div style="cursor:pointer;" @click="onClickArticle(item)"
                               v-html="item.highlightArticleTitle"></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>

              <!--<a-list-->
              <!--    v-if="isDesktop"-->
              <!--    :data-source="TextList"-->
              <!--    :loading="initLoading"-->
              <!--    class="demo-loadmore-list"-->
              <!--    item-layout="horizontal"-->
              <!--&gt;-->
              <!--  <template #renderItem="{ item }">-->
              <!--    <a-list-item v-if="!isShowSearchArticleResult">-->
              <!--      <img-->
              <!--          :src="item.articleCover"-->
              <!--          alt="logo"-->
              <!--          :width="isMobile ? '120' : '272'"-->
              <!--      />-->
              <!--      <a-skeleton :loading="!!item.loading" :title="false" active avatar>-->
              <!--        <a-list-item-meta-->
              <!--            :description="item.articleIntroduction"-->
              <!--            style="margin-left: 5px"-->
              <!--        >-->
              <!--          <template #title>-->
              <!--            &lt;!&ndash;<h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>&ndash;&gt;-->
              <!--            <div style="cursor:pointer;" @click="onClickArticle(item)" v-html="item.articleTitle"></div>-->
              <!--          </template>-->
              <!--        </a-list-item-meta>-->
              <!--      </a-skeleton>-->
              <!--    </a-list-item>-->
              <!--    <a-list-item v-if="isShowSearchArticleResult">-->
              <!--      <img-->
              <!--          :src="item.articleCover"-->
              <!--          alt="logo"-->
              <!--          :width="isMobile ? '120' : '272'"-->
              <!--      />-->
              <!--      <a-skeleton :loading="!!item.loading" :title="false" active avatar>-->
              <!--        <a-list-item-meta-->
              <!--            :description="item.highlightArticleIntroduction"-->
              <!--            style="margin-left: 5px"-->
              <!--        >-->
              <!--          <template #title>-->
              <!--            &lt;!&ndash;<h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>&ndash;&gt;-->
              <!--            <div style="cursor:pointer;" @click="onClickArticle(item)"-->
              <!--                 v-html="item.highlightArticleTitle"></div>-->
              <!--          </template>-->
              <!--        </a-list-item-meta>-->
              <!--      </a-skeleton>-->
              <!--    </a-list-item>-->
              <!--  </template>-->
              <!--</a-list>-->
              <!--PC_正文文章列表_END-->

              <!--平板端_正文文章列表_START-->
              <a-list
                  v-if="isTablet"
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list tablet-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item :style="{ height: '160px', padding:0 }">
                    <img
                        :src="item.articleCover"
                        alt="文章封面"
                        style="width: 160px; height: 125px; object-fit: cover; border-radius: 6px;"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta style="margin-left: 8px">
                        <template #title>
                          <div
                              style="cursor: pointer; font-size: 16px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                              @click="onClickArticle(item)"
                              v-html="isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                          ></div>
                        </template>
                        <template #description>
                          <div
                              style="font-size: 14px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                              v-html="isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                          ></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>
              <!--平板端_正文文章列表_END-->

              <!--移动端_正文文章列表_START-->
              <a-list
                  v-if="isMobile"
                  :data-source="TextList"
                  :loading="initLoading"
                  class="demo-loadmore-list"
                  item-layout="horizontal"
              >
                <template #renderItem="{ item }">
                  <a-list-item v-if="!isShowSearchArticleResult" style="height: 110px">
                    <img
                        :src="item.articleCover"
                        alt="logo"
                        style="width: 100px; height: 75px; object-fit: cover; border-radius: 6px;"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta
                          style="margin-left: 12px"
                      >
                        <template #title>
                          <!--<h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>-->
                          <div style="cursor:pointer; font-size: 14px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;" @click="onClickArticle(item)" v-html="item.articleTitle"></div>
                        </template>
                        <template #description>
                          <div style="font-size: 10px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">{{ item.articleIntroduction }}</div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                  <a-list-item v-if="isShowSearchArticleResult">
                    <img
                        :src="item.articleCover"
                        alt="logo"
                        style="width: 100px; height: 75px; object-fit: cover; border-radius: 6px;"
                    />
                    <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                      <a-list-item-meta
                          style="margin-left: 12px"
                      >
                        <template #title>
                          <!--<h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>-->
                          <div style="cursor:pointer; font-size: 16px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;" @click="onClickArticle(item)"
                               v-html="item.highlightArticleTitle"></div>
                        </template>
                        <template #description>
                          <div style="font-size: 14px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" v-html="item.highlightArticleIntroduction"></div>
                        </template>
                      </a-list-item-meta>
                    </a-skeleton>
                  </a-list-item>
                </template>
              </a-list>
              <!--移动端_正文文章列表_END-->

              <el-pagination
                  v-show="total > 0"
                  :current-page="queryParams.pageNum"
                  :page-size="queryParams.pageSize"
                  :total="total"
                  layout="total,prev, pager, next, jumper"
                  @current-change="handleCurrentChange"
              />
            </a-tab-pane>

            <!-- 移动端专用热榜tab -->
            <a-tab-pane v-if="isMobile" key="hot-topic" tab="Hot Topic">
              <div class="mobile-hot-topic">
                <div style="display: flex; align-items: center; margin-bottom: 16px;">
                  <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px; margin-right: 8px;"/>
                  <span style="font-size: 18px; font-weight: 500;">Hot Topic</span>
                  <span style="margin-left: auto; cursor: pointer; display: flex; align-items: center;" @click="onRefresh">
                    <img src="@/assets/images/student/icon/refresh.png" style="width: 16px;height: 16px; margin-right: 4px;"/>
                    <span style="font-size: 14px;">Refresh</span>
                  </span>
                </div>
                <a-list size="large">
                  <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId">
                    <div style="display: flex; align-items: center; width: 100%;">
                      <span style="margin-right: 12px; font-weight: bold; min-width: 20px;">
                        <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                        <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                        <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                        <span v-else style="color: #a1a3a6;font-size: 16px">{{ index + 1 }}</span>
                      </span>
                      <div style="cursor: pointer; flex: 1; display: flex; align-items: center;" @click="onArticleTitle(item)">
                        <img
                            :src="item.articleCover"
                            alt="logo"
                            style="width: 80px; height: 60px; object-fit: cover; margin-right: 12px; border-radius: 4px;"
                        />
                        <div style="flex: 1;">
                          <div style="font-size: 14px; line-height: 1.4; color: #333; font-weight: 500;">
                            {{ item.articleTitle }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </a-list-item>
                </a-list>
              </div>
            </a-tab-pane>
          </a-tabs>
        </a-col>
        <!--正文中间列表结束-->

        <!--正文右侧_热榜开始 (仅PC端显示)-->
        <a-col
            v-if="isDesktop"
            :md="{ span: 7, offset: 1 }"
            :lg="{ span: 7, offset: 1 }"
            :xl="{ span: 7, offset: 1 }"
            style="padding-left: 4vw"
        >
          <el-card class="update-log">
            <template v-slot:header>
              <div class="clearfix">
                <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px"/>
                <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <!--<img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/> 换一换-->
                  <img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/>
                  <span style="font-size: 16px; margin-left: 5px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="large">
                <!--<template #renderItem="{ item }">-->
                <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId">
                  <el-row>
                    <el-col :span="1">
                      <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                      <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                      <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                      <span v-else style="color: #a1a3a6;font-size: 16px">{{ index + 1 }}</span>
                    </el-col>
                    <el-col :span="23">
                      <div style="cursor: pointer;" @click="onArticleTitle(item)">
                        <el-row>
                          <el-col :span="9">
                            <img
                                :src="item.articleCover"
                                alt="logo"
                                width="102"
                            />
                          </el-col>
                          <el-col :span="15" style="font-size: 16px;">
                            {{ item.articleTitle }}
                          </el-col>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
                <!--</template>-->
              </a-list>
            </div>
          </el-card>
        </a-col>
        <!--<a-col-->
        <!--    v-if="isDesktop"-->
        <!--    :md="{ span: 7, offset: 1 }"-->
        <!--    :lg="{ span: 12, offset: 3 }"-->
        <!--    :xl="{ span: 12, offset: 3 }"-->
        <!--    style="padding-left: 4vw"-->
        <!--&gt;-->
        <!--  <el-card class="update-log">-->
        <!--    <template v-slot:header>-->
        <!--      <div class="clearfix">-->
        <!--        <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px"/>-->
        <!--        <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>-->
        <!--        <span style="float:right;cursor: pointer" @click="onRefresh">-->
        <!--          <img src="@/assets/images/student/icon/refresh.png" style="width: 18px;height: 18px"/>-->
        <!--          <span style="font-size: 16px; margin-left: 5px">Refresh</span>-->
        <!--        </span>-->
        <!--      </div>-->
        <!--    </template>-->
        <!--    <div class="body">-->
        <!--      <a-list size="large">-->
        <!--        <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId">-->
        <!--          <el-row>-->
        <!--            <el-col :span="1">-->
        <!--              <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>-->
        <!--              <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>-->
        <!--              <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>-->
        <!--              <span v-else style="color: #a1a3a6;font-size: 16px">{{ index + 1 }}</span>-->
        <!--            </el-col>-->
        <!--            <el-col :span="23">-->
        <!--              <div style="cursor: pointer;" @click="onArticleTitle(item)">-->
        <!--                <el-row>-->
        <!--                  <el-col :span="9">-->
        <!--                    <img-->
        <!--                        :src="item.articleCover"-->
        <!--                        alt="logo"-->
        <!--                        width="102"-->
        <!--                    />-->
        <!--                  </el-col>-->
        <!--                  <el-col :span="15" style="font-size: 16px;">-->
        <!--                    {{ item.articleTitle }}-->
        <!--                  </el-col>-->
        <!--                </el-row>-->
        <!--              </div>-->
        <!--            </el-col>-->
        <!--          </el-row>-->
        <!--        </a-list-item>-->
        <!--      </a-list>-->
        <!--    </div>-->
        <!--  </el-card>-->
        <!--</a-col>-->
        <!--正文右侧_热榜结束-->


        <!--正文右侧_热榜开始 (仅平板端显示)-->
        <a-col
            v-if="isTablet"
            :xs="{ span: 8, offset: 0 }"
            :sm="{ span: 8, offset: 0 }"
            :md="{ span: 8, offset: 0 }"
            style="padding: 0; margin-left: 16px"
        >
          <el-card class="" style="padding: 0 !important;">
            <template v-slot:header>
              <div>
                <img src="@/assets/images/student/icon/hot.png" style="width: 22px;height: 22px"/>
                <span style="font-size: 18px;padding-top: 10px">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                    <img src="@/assets/images/student/icon/refresh.png" style="width: 16px;height: 16px"/>
                    <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
              </div>
            </template>
            <div class="body">
              <a-list size="default">
                <a-list-item v-for="(item,index) in hotArticlesInfoList" :key="item.articleId" :style="{ padding:0 }">
                  <el-row>
                    <el-col :span="2">
                      <span v-if="index===0" style="color: #ff403a;font-size: 14px">1</span>
                      <span v-else-if="index===1" style="color: #ff9500;font-size: 14px">2</span>
                      <span v-else-if="index===2" style="color: #fc0;font-size: 14px">3</span>
                      <span v-else style="color: #a1a3a6;font-size: 14px">{{ index + 1 }}</span>
                    </el-col>
                    <el-col :span="22">
                      <div style="cursor: pointer;" @click="onArticleTitle(item)">
                        <el-row>
                          <el-col
                              :xs="{ span: 8, offset: 0 }"
                              :sm="{ span: 8, offset: 0 }"
                              :md="{ span: 8, offset: 0 }"
                          >
                            <img
                                :src="item.articleCover"
                                alt="logo"
                                style="width: 100%; max-width: 80px; height: 60px; object-fit: cover; border-radius: 4px;"
                            />
                          </el-col>
                          <el-col
                              :xs="{ span: 16, offset: 0 }"
                              :sm="{ span: 16, offset: 0 }"
                              :md="{ span: 16, offset: 0 }"
                              style="margin-left: 0px;"
                          >
                            <div style="
                                    display: -webkit-box;
                                    -webkit-line-clamp: 3;
                                    -webkit-box-orient: vertical;
                                    overflow: hidden;
                                    font-size: clamp(10px, 2vw, 12px);
                                ">
                              {{ item.articleTitle }}
                            </div>
                          </el-col>
                        </el-row>
                      </div>
                    </el-col>
                  </el-row>
                </a-list-item>
              </a-list>
            </div>
          </el-card>
        </a-col>
        <!--正文右侧_热榜结束 (仅平板端显示)-->
      </a-row>
    </el-main>
  </div>
</template>

<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import {useBreakpoints} from '@vueuse/core'
import {AppstoreOutlined, HomeOutlined} from "@ant-design/icons-vue";
import useUserStore from "../../store/modules/user.js";

// 响应式断点检测
const breakpoints = useBreakpoints({
  mobile: 768,    // <768px
  tablet: 992,    // 768-992px
  desktop: 1200   // >=1920px
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px
const showMobileMenu = ref(false)

// 监听窗口变化
const handleResize = () => {
  if (!isMobile.value) {
    showMobileMenu.value = false
  }
}

onMounted(() => {
  console.log('window.innerWidth:', window.innerWidth)
  console.log('isMobile===>', isMobile.value)
  console.log('isTablet===>', isTablet.value)
  console.log('isDesktop===>', isDesktop.value)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})


const leftTabsValue = ref([
  {
    key: '0',
    icon: () => h(HomeOutlined),
    label: 'Home',
    title: 'Home',
  },
  {
    key: '1',
    icon: () => h(AppstoreOutlined),
    label: 'My Tasks',
    title: 'My Tasks',
  }
])
const mobileTabsValue = ref([
  {
    key: '0',
    label: 'Home',
    title: 'Home',
    hasBadge: true
  },
  {
    key: '1',
    label: 'My Tasks',
    title: 'My Tasks',
    hasBadge: true
  },
  {
    key: 'message',
    label: 'Message',
    title: 'Message',
    hasBadge: true
  },
  {
    key: 'join',
    label: 'Join',
    title: 'Join',
    hasBadge: true
  },
  {
    key: 'about',
    label: 'About us',
    title: 'About us',
    hasBadge: false
  }
])
const userStore = useUserStore()


const isOpenDialog = ref(false);
const isShowSearchArticleResult = ref(false)
const tabsValue = ref([
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/smartnews-science?page=1",
    "articleTypeId": 1,
    "articleTypeName": "Science",
    "sortNum": 1,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/smartnews-history-archaeology?page=1",
    "articleTypeId": 2,
    "articleTypeName": "History",
    "sortNum": 2,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/smartnews-ideas-innovations?page=1",
    "articleTypeId": 3,
    "articleTypeName": "Innovation",
    "sortNum": 3,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/smartnews-arts-culture?page=1",
    "articleTypeId": 4,
    "articleTypeName": "Arts&Culture",
    "sortNum": 4,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/smartnews-travel?page=1",
    "articleTypeId": 5,
    "articleTypeName": "Travel",
    "sortNum": 5,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/archaeology?page=1",
    "articleTypeId": 6,
    "articleTypeName": "Archaeology",
    "sortNum": 6,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.snexplores.org/topic/science-society/page/1",
    "articleTypeId": 7,
    "articleTypeName": "Science&Society",
    "sortNum": 7,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/world-history",
    "articleTypeId": 9,
    "articleTypeName": "WordHistory",
    "sortNum": 8,
    "isDelete": 0
  },
  {
    "createBy": null,
    "createTime": "2025-06-14 10:01:11",
    "updateBy": null,
    "updateTime": "2025-06-14 10:01:11",
    "remark": "https://www.smithsonianmag.com/category/human-behavior",
    "articleTypeId": 11,
    "articleTypeName": "Human Behavior",
    "sortNum": 10,
    "isDelete": 0
  }
]);
const activeKey = ref(1);
const hotArticlesInfoList = ref([
  {
    "articleId": "1862755299270627332",
    "hotArticlesId": 5,
    "heat": 1,
    "articleTypeName": "Travel",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/b2/31/b2312df4-8af7-4faf-a426-e7bcdd5ead41/gettyimages-1242157454.jpg",
    "articleTitle": "Notre-Dame Cathedral Will Reopen by 2024",
    "articleIntroduction": "Sections Officials say that the iconic structure will be ready for visitors in time for the Olympics Brigit Katz Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/cpyYH5ybVCv0t4B5GLHn0xuMkOY=/1000x750/filters:no_upscale():focal(2555x1703:2556x1704)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/b2/31/b2312df4-8af7-4faf-a426-e7bcdd5ead41/gettyimages-1242157454.jpg\" alt=\"Notre-Dame\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  French Culture Minister Rima Abdul Malak visiting Notre-Dame Cathedral on July 28 <span class=\"credit\">Photo by Geoffroy Van der Hasselt / AFP via Getty Images</span>\n </figcaption>\n</figure><p>Despite persistent delays and debates, Notre-Dame Cathedral in Paris is scheduled to reopen to the public by 2024—five years after a devastating fire ripped through the iconic Paris landmark, collapsing its roof and toppling its iconic spire.</p>\n<p>Rima Abdul Malak, the French minister of culture, announced last week that the clean-up phase is over, and workers will be able to start the rebuilding phase at the end of the summer, reports Reuters.</p>\n<p>Shortly after the fire, which onlookers around the world followed with dismay, French President Emmanuel Macron pledged to see the cathedral rebuilt within five years—in time for the Olympic Games that will be held in Paris in the summer of 2024.</p>\n<p>At the time, some experts deemed his ambitions “unrealistic,” and many obstacles have indeed popped up along the path to reconstruction.</p>\n<p>Some feared that a 250-ton mass of scaffolding, welded together by the blaze, could not be removed without causing further damage to the cathedral. “Toxic fallout” from lead particles that were released upon the collapse of Notre-Dame’s roof caused delays in the restoration process, and France’s Covid-19 lockdown also put the project on hold.</p>\n<p>Also divisive were questions about what the restoration of the 850-year-old building should look like. The French Senate rejected calls to replace the spire with a modern design, ultimately voting to restore it to its “last known visual state.” But France’s National Heritage and Architecture Commission did approve proposals to modernize Notre-Dame’s interior with new additions like contemporary artworks—a plan that some critics described as a “woke Disney revamp.”</p>\n<p>In spite of these setbacks and controversies, Abdul Malak said that progress was moving ahead according to a timeline established by General Jean-Louis Georgelin, the army chief overseeing Notre-Dame’s reconstruction, reports Artnet’s Anna Sansom.</p>\n<p>The reconstruction project is expensive, and since the fire donors have contributed hundreds of millions of dollars. To reinstall the spire, wood pieces cut from hundreds of centuries-old oak trees will be assembled in carpenters’ workshops and transported to Notre-Dame in early 2023.</p>\n<p>A parallel initiative to invigorate Notre-Dame’s surroundings is also underway. Funded by Paris City Hall, the redesign includes planting more vegetation in the area and installing a cooling system, the New York Times’ Aurelien Breeden reported in June.</p>\n<p>Per the Times, Paris Mayor Anne Hidalgo said that Notre-Dame “had to be left in its beauty and have everything around it be a showcase for that beauty.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null,
    "createTime": "2024-06-07 16:09:46",
    "updateTime": "2024-12-24 01:51:48",
    "remark": null
  },
  {
    "articleId": "1862755299270627334",
    "hotArticlesId": 2,
    "heat": 2,
    "articleTypeName": "Travel",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/fa/2a/fa2a1615-8df1-4540-9498-17bea4866c4d/52201673799_b730dc5cfe_k.jpg",
    "articleTitle": "Hawai’i Volcanoes National Park Is Expanding by 16,000 Acres",
    "articleIntroduction": "Sections The National Park Service is taking over stewardship of Pōhue Bay, an area full of cultural sites and endangered animals Sarah Kuta Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/0UDNlnQtnd_N-P2QeWz53fQfMIY=/1000x750/filters:no_upscale():focal(1024x683:1025x684)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/fa/2a/fa2a1615-8df1-4540-9498-17bea4866c4d/52201673799_b730dc5cfe_k.jpg\" alt=\"Waves at Pōhue Bay\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  Waves at Pōhue Bay <span class=\"credit\">J. Ferracane / National Park Service</span>\n </figcaption>\n</figure><p>As the National Park Service (NPS) takes over ownership of Pōhue Bay, an area brimming with Hawaiian cultural sites, petroglyphs, lava tubes and endangered animals, visitors to Hawai‘i Volcanoes National Park will soon be able to explore an additional 26 square miles of protected shoreline along the Big Island’s southern coast.</p>\n<p>In July, the nonprofit conservation group Trust for Public Land (TPL) donated a 16,451-acre parcel that stretches from Māmalahoa Highway to the shoreline of Pōhue Bay to the park service, according to a statement. Developers had previously eyed the area for homes, resorts and golf courses, but community members, nonprofits and elected leaders opposed any development of Pōhue Bay and urged the park service to acquire it.</p>\n<p>TPL bought the land for roughly $9.4 million, then transferred ownership and stewardship to the NPS. The group also donated $800,000 to the Friends of Volcanoes National Park to help support the park service’s management of the bay.</p>\n<p>“Pōhue is an incredibly precious and culturally significant landscape that needs to be protected,” says Rhonda Loh, the park’s superintendent, in the statement.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/6fZww5215JBYFLjkxsveEsVYu1M=/fit-in/1072x0/filters:focal(480x361:481x362)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/cf/26/cf261ad7-9000-4e0d-99e1-a8ca66ef8340/960_img_8187.jpeg\" alt=\"A view of Pōhue Bay\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  A view of Pōhue Bay&nbsp; <span class=\"credit\">S. Roper-Todd / National Park Service</span>\n </figcaption>\n</figure><p>Though it’s now officially within the park’s boundaries, Pōhue Bay is off limits to the public while the NPS determines how best to protect its cultural and natural resources, adds bathrooms and trash removal, and scales up emergency response to the area.</p>\n<p>“The first step is listening to … the Native Hawaiian families who have ancestral and traditional subsistence connections to the land and the shoreline,” Jessica Ferracane, a spokeswoman for the park, tells SFGate’s Jeanne Cooper. “We want to understand their concerns about what needs protection there, and we want to use that knowledge they provide to inform management decisions.”</p>\n<p>Even after the park service develops an operating plan, the coastline will remain a protected playground for various species of wildlife, including the endangered hawksbill turtle (honu‘ea) and the endangered Hawaiian monk seal. It’s also a haven for many migratory and native birds, including the frigatebird (ʻiwa), white-tailed tropicbird (koaʻe kea), golden plover (kōlea), wandering tattler (ʻūlili) and black-crowned night heron (ʻaukuʻu). Rare red shrimp (ʻōpaeʻula) live in the region’s anchialine pools, which have a unique blend of fresh and salt water.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/ly-ibiP4qYtzVJEpeTSZWc6FWys=/fit-in/1072x0/filters:focal(1024x580:1025x581)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/0b/99/0b991015-8766-40d7-9004-ee09988c7876/52201431538_fa4bc09230_k.jpg\" alt=\"Endangered turtle\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  An endangered Hawaiian hawksbill turtle at Pōhue Bay <span class=\"credit\">National Park Service</span>\n </figcaption>\n</figure><p>Pōhue Bay is also home to many culturally significant Native Hawaiian artifacts and places, including the largest recorded abrader tool quarry in the state, a burial site, fishing shrines, the remains of coastal villages and mountain-to-sea (mauka-makai) trails. A portion of an ancient coastal trail system called the Ala Kahakai National Historic Trail is located along the shoreline, too.</p>\n<p>Because of the bay’s rich historic and cultural importance, some residents of the rural Kau district, where the bay is located, are concerned that opening up Pōhue Bay to national park visitors will lead to overtourism and other issues.</p>\n<p>“When you have open access and everyone is free to do as they please, coupled with the lack of education, security or enforcement, places get overharvested and sacred sites get destroyed,” Nohealani Kaawa, a Native Hawaiian cultural practitioner who lives in Kau, tells SFGate.</p>\n<p>The donation—the park’s largest additional since 2003—brings Hawai‘i Volcanoes National Park’s total acreage up to 554 square miles. Last year, roughly 1.2 million travelers visited the park, which is home to Mauna Loa, the largest active volcano in the world, as well as Mauna Kea, an active volcano that also doubles as the world’s tallest mountain (when measured from base to peak). Kīlauea, the youngest and most active volcano on the Big Island, is also located within the park’s bounds.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null,
    "createTime": "2024-06-07 16:09:38",
    "updateTime": "2024-12-24 01:52:25",
    "remark": null
  },
  {
    "articleId": "1862755299333541902",
    "hotArticlesId": 4,
    "heat": 3,
    "articleTypeName": "Human Behavior",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/d5/c9/d5c92efa-74b5-468d-8246-fafbf4d530e5/mosquito-biting.jpg",
    "articleTitle": "Mosquito Deterrents: The Good, the Bad and the Potentially Effective",
    "articleIntroduction": "Sections With Zika and other mosquito-borne illnesses on the rise, researchers are looking for the next best way to keep the bugs from biting Emily Matchar Innovation Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/383dqwYXsw3ReT4hY5oFa2_HM_k=/1000x750/filters:no_upscale()/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/d5/c9/d5c92efa-74b5-468d-8246-fafbf4d530e5/mosquito-biting.jpg\" alt=\"mosquito-biting.jpg\" itemprop=\"image\">\n <figcaption class=\"caption\"><span class=\"credit\">CDC/PHIL/Corbis</span>\n </figcaption>\n</figure><p>There’s not much that's good about mosquitoes. The itch-inducing little suckers kill about 725,000 people a year worldwide through the diseases they transmit: malaria, dengue fever, yellow fever, encephalitis, chikungunya, and West Nile virus, just to name a few. Now, with news that the mosquito-borne Zika virus may be causing an epidemic of severe birth defects across South America, Central America and the Caribbean, there’s been an increased focus on mosquito control. Here, we’re highlighting some of the most interesting anti-mosquito innovations of the past few years, some more effective than others.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null,
    "createTime": "2024-06-07 16:09:42",
    "updateTime": "2024-12-24 01:50:47",
    "remark": null
  },
  {
    "articleId": "1862754573739921441",
    "hotArticlesId": 1,
    "heat": 4,
    "articleTypeName": "Science",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/4e/28/4e28d3b8-852e-4648-8e1e-fe81eb4839a1/456413832_487179584076657_4724674401960514023_n.jpg",
    "articleTitle": "Mysterious Craters Discovered on the Bottom of Lake Michigan Could Hold Lessons About Early Life on Earth",
    "articleIntroduction": "Sections Scientists aren’t sure how the circular indentations some 450 feet below the surface formed, but they hope to investigate further Sarah Kuta Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/HJp22iDOASgSglVyCUJVWvJNaz0=/1000x750/filters:no_upscale():focal(720x542:721x543)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/4e/28/4e28d3b8-852e-4648-8e1e-fe81eb4839a1/456413832_487179584076657_4724674401960514023_n.jpg\" alt=\"Back of a boat with equipment on it overlooked the water\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  Researchers found roughly 40 depressions on the lake bed of Lake Michigan within the&nbsp;Wisconsin Shipwreck Coast National Marine Sanctuary. <span class=\"credit\"><a href=\"https://www.facebook.com/WisconsinShipwreckCoastNMS/posts/pfbid02Wp3SjCzyoR95bT2bhzSf9ZLjE7RD5PBh8GFnCKB3KBC5yp2MMpReyVNvGrFinsrl\">Wisconsin Shipwreck Coast National Marine Sanctuary / Facebook</a></span>\n </figcaption>\n</figure><p>The Great Lakes are full of mysterious clues about the past, from prehistoric hunting blinds to a Stonehenge-like arrangement of granite blocks.</p>\n<p>Now, researchers have made yet another puzzling discovery deep beneath the surface of Lake Michigan: large, circular craters.</p>\n<p>In 2022, a team of researchers with the National Oceanic and Atmospheric Administration (NOAA) set sail on Lake Michigan to map the Wisconsin Shipwreck Coast National Marine Sanctuary, a federally designated area that protects at least 36 shipwrecks.</p>\n<p>During that expedition, they were surprised to find massive depressions dotting the lakebed. Around the same time, shipwreck hunters Brendon Baillod and Dusty Klifman also noticed the craters.</p>\n<p>In late August, researchers returned to the marine sanctuary to take a closer look using a remotely operated underwater vehicle. They found roughly 40 depressions ranging from about 300 to 600 feet across, reports the Milwaukee Journal Sentinel’s Caitlin Looby. The craters are located roughly 14 miles southeast of Sheboygan, Wisconsin, some 450 feet below the surface of the lake. They’re roughly laid out in a line.</p>\n<p>“How did they form? Why are they there, specifically in the bedrock?” Kevin Cullen, executive director of the Wisconsin Maritime Museum, says to NBC26 WGBA-TV’s Preston Stober. “We’re all scratching our heads wondering what could these things be.”</p>\n<p>While scientists don’t know what created the depressions, one possible explanation is that they are sinkholes that formed as groundwater flowed beneath the lake’s limestone bedrock. If that were true, the groundwater may have eroded some of the limestone, causing caverns to form. Eventually, the caverns’ ceilings might have collapsed, making the large indentations on the lakebed.</p>\n<p>Another possibility is that they were shaped by glaciers, per NBC 26. Or, the cavities could have formed “in the deep bottom sediment due either to water upwelling from below or trapped hydrocarbon offgassing,” Baillod tells Live Science’s Sascha Pare.</p>\n<p>The depressions are dark, chilly and mostly devoid of oxygen, with temperatures that hover around 38 degrees Fahrenheit, per the Milwaukee Journal Sentinel. A handful of creatures can live in these conditions, including opossum shrimp, deepwater sculpin fish and the invasive quagga mussels that have disrupted the Great Lakes ecosystem.</p>\n<p>Scientists suspect specially adapted bacteria may also live in the Lake Michigan craters, because they’ve found bacteria living in similar sinkholes at the bottom of Lake Huron. But they plan to investigate further to confirm.</p>\n<p>For researchers, the Lake Michigan craters are more than just curiosities. They also offer a rare chance to explore extreme environments—like those found in Antarctica or in hydrothermal vents at the bottom of the ocean—without needing to travel far. What’s more, the indentations could provide additional insights about early microbial life on Earth, which thrived when oxygen wasn’t present.</p>\n<p>“Right in our backyard, we have a window to the past, as well as to the deep sea,” says Bopi Biddanda, a microbial ecologist at Michigan’s Grand Valley State University, to WUWM’s Lina Tran.</p>\n<p>Scientists have explored only about 15 percent of the bottom of the Great Lakes. An initiative called Lakebed 2030 hopes to change that, with a goal of creating a complete map of the Great Lakes by the end of this decade. As that work continues, researchers will likely make additional discoveries in these vast bodies of water.</p>\n<p>“That’s the beauty of storytelling, the beauty of scientific inquiry,” Cullen says to NBC 26. “There’s always new stones to be uncovered.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null,
    "createTime": "2024-06-07 16:09:33",
    "updateTime": "2024-12-24 01:42:36",
    "remark": null
  }
])
const TextList = ref([
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4639;isTranslateFinish=>0",
    "articleId": "1862755299073495051",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/charlotte-the-pregnant-virgin-stingray-dies-after-diagnosis-of-reproductive-disease-180984643/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/29/a1/29a10843-cb53-4808-b49a-fd229a727237/430063553_706533311658853_4996824608781781526_n.jpg",
    "articleTitle": "Charlotte the 'Pregnant Virgin' Stingray Dies After Diagnosis of Reproductive Disease",
    "articleIntroduction": "Sections The animal drew attention earlier this year for becoming pregnant despite having no male ray in her tank Will Sullivan Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/Ov2Hy5duxBf9xDTdnv-kn_WQJjk=/1000x750/filters:no_upscale():focal(1024x770:1025x771)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/29/a1/29a10843-cb53-4808-b49a-fd229a727237/430063553_706533311658853_4996824608781781526_n.jpg\" alt=\"A stingray sits at the bottom of a sandy aquarium tank\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  At the beginning of June, aquarium officials announced Charlotte was no longer pregnant due to a reproductive disease. <span class=\"credit\">Aquarium &amp; Shark Lab by Team ECCO via Facebook</span>\n </figcaption>\n</figure><p>Charlotte the stingray, whose mysterious pregnancy grabbed headlines earlier this year and earned her a legion of online fans, has died, according to the Aquarium & Shark Lab by Team ECCO, the facility where Charlotte lived.</p>\n<p>The ray’s death comes roughly one month after the aquarium, located in Hendersonville, North Carolina, announced that Charlotte had a reproductive disease.</p>\n<p>“We are sad to announce, after continuing treatment with her medical care team and specialist, our ray Charlotte passed away today,” the aquarium wrote in a Facebook post over the weekend. “We are continuing to work with her medical care team and research specialist. The Team ECCO family appreciates your continued love and support while we navigate this great loss.”</p>\n<p>In February, the aquarium announced its female ray was pregnant with up to four pups. The news caused a stir, because Charlotte hadn’t been around a male ray in at least eight years, raising the question of how she became pregnant.</p>\n<p>Brenda Ramer, founder of the aquarium, speculated that Charlotte could have been impregnated by one of the male sharks that shared her tank, according to NPR’s Bill Chappell. But scientists never considered this a real possibility.</p>\n<p>“We should set the record straight that there aren’t some shark-ray shenanigans happening here,” Kady Lyons, a research scientist at the Georgia Aquarium, told Ben Finley of the Associated Press (AP) in February.</p>\n<p>“It’s like saying your dog and your cat are having a baby,” Larry Boles, director of the Aquarium Science Program at Oregon Coast Community College, told USA Today’s Mary Walrath-Holdridge in May.</p>\n<p>The more likely explanation, scientists said, is an asexual reproductive process called parthenogenesis, in which an egg develops without fertilization. The term comes from the Greek words “parthenos,” meaning virgin, and “genesis,” meaning origin. More than 2,000 species are thought to be able to reproduce this way, including some plants, insects, birds and reptiles—though it rarely occurs in higher vertebrates.</p>\n<p>Experts quickly developed doubts around the stingray’s condition—and her standard of care. The aquarium had said Charlotte’s pregnancy might have begun in November, but stingrays typically have a gestation period of just four to five months.</p>\n<p>“If the animal was pregnant, it should have delivered,” Boles told USA Today in May. “So it’s not having a normal pregnancy, and it’s certainly probably not going to deliver any viable pups. That alone is cause for immediate veterinary care.”</p>\n<p>Others noted the facility is not accredited by the Association of Zoos and Aquariums, meaning it does not need to adhere to the annual examinations required by the program. The aquarium has not named any scientists or veterinarians that may have been working with them in recent weeks, per USA Today’s Saman Shafiq and Mary Walrath-Holdridge, though it has made references to a medical care team.</p>\n<p>The aquarium announced at the end of May that Charlotte had developed a rare reproductive disease, and on June 5, they said that as a result of the disease, she was no longer pregnant.</p>\n<p>“The medical team ... reported that Charlotte is stable and continues to show no decrease in appetite or activity,” the aquarium said in a Facebook post. “Charlotte continues to be in her normal routine and content.”</p>\n<p>The aquarium did not post any updates on Facebook about Charlotte’s health between June 5 and her death. In its announcement this week, the aquarium said it will be closed temporarily.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4640;isTranslateFinish=>0",
    "articleId": "1862755299073495054",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/two-pandas-arrive-at-the-san-diego-zoo-the-first-to-enter-the-us-in-21-years-180984636/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/cd/40/cd405d6b-52eb-44e6-bab1-a7d76cb56b6f/yun_chuan_01.jpg",
    "articleTitle": "Two Pandas Arrive at the San Diego Zoo, the First to Enter the U.S. in 21 Years",
    "articleIntroduction": "Sections For months, the only pandas in the country had been in Atlanta. Next, San Francisco and Washington, D.C., are expected to also receive pandas this year Will Sullivan Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/foD2nBv2-MfjX8IGmXGHJ8RRB0A=/1000x750/filters:no_upscale():focal(1100x744:1101x745)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/cd/40/cd405d6b-52eb-44e6-bab1-a7d76cb56b6f/yun_chuan_01.jpg\" alt=\"A panda chews on bamboo\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  Yun Chuan is \"serious about his bamboo but mild-mannered toward others,\" according to the <a href=\"https://stories.sandiegozoo.org/2024/04/29/the-best-is-yet-to-come/\">San Diego Zoo</a>. <span class=\"credit\">San Diego Zoo Wildlife Alliance</span>\n </figcaption>\n</figure><p>A pair of giant pandas arrived at the San Diego Zoo from China last Thursday, marking the first time in 21 years that giant pandas have entered the United States.</p>\n<p>The two pandas, Yun Chuan and Xin Bao, will not be visible to the public for several weeks as they acclimate to their new home, according to a statement from the San Diego Zoo Wildlife Alliance. Yun Chuan, an almost 5-year-old male, is the son of a panda born at the San Diego Zoo in 2007. Xin Bao is female and nearly 4 years old, per the Associated Press.</p>\n<p>Yun Chuan, whose name means “big river of cloud,” has a long, slightly pointy nose. His caretakers in China describe him as kind, clever and sensitive, and he would hum to get their attention. Xin Bao has a large, round face and fluffy ears. She’s reportedly active and witty, a strong climber and a bit of a playful roughhouser with other pandas.</p>\n<p>A 2014 census found that there were 1,864 giant pandas living in the wild—a low, albeit increasing number, as only around 1,000 pandas were alive in the late 1970s. In 2016, the International Union for Conservation of Nature upgraded giant pandas’ extinction risk from “endangered” to “vulnerable,” reflecting the species’ positive progress.</p>\n<p>Currently, the Atlanta Zoo, home to four giant pandas, is the only place in the U.S. with giant pandas on view. In May, Smithsonian’s National Zoo and Conservation Biology Institute announced it will receive two pandas from China by the end of the year. The zoo’s previous pandas returned to China last November, marking the first time in 23 years that the nation’s capital has been panda-free. The San Francisco Zoo will also welcome pandas later this year.</p>\n<p>Between 1996 and 2019, the San Diego Zoo housed nine pandas, according to Axios’ Kate Murphy.</p>\n<p>Leaders of the zoo and San Diego Mayor Todd Gloria attended a farewell ceremony for the pandas alongside U.S. and Chinese dignitaries in China’s Sichuan province last week.</p>\n<p>“We are incredibly excited to welcome Yun Chuan and Xin Bao to the San Diego Zoo,” Paul Baribault, president and CEO of the San Diego Zoo Wildlife Alliance, says in the statement. “This farewell celebrates their journey and underscores a collaboration between the United States and China on vital conservation efforts. Our long-standing partnership with China Wildlife Conservation Association has been instrumental in advancing giant panda conservation, and we look forward to continuing our work together to ensure the survival and thriving of this iconic species.”</p>\n<p>Nutritionists and vets from China accompanied the pandas on their journey to the U.S. and will stay for three months to help the animals adjust to their new home, writes the Washington Post’s Jennifer Hassan. Caretaker Huang Shan has taught the pandas commands in English, according to ABC News’ Kelly McCarthy.</p>\n<p>Captivity isn’t always easy on pandas. A 2023 study, for example, found that pandas are less active when living in latitudes different from their natural habitats.</p>\n<p>But the San Diego Zoo says its partnership with the China Wildlife Conservation Association aims to improve the health and resilience of giant panda populations and protect the animals from extinction. And Chinese conservationists hope the effort will boost management of panda diseases, per the Washington Post. The conservation program at Smithsonian’s National Zoo and Conservation Biology Institute studies panda behavior, health, nutrition, genetics, habitat and reproduction “to give pandas a brighter future in the wild and under human care.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4641;isTranslateFinish=>0",
    "articleId": "1862755299073495055",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/earths-inner-core-may-be-slowing-its-spin-another-study-suggests-180984622/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/80/ba/80ba370d-292e-4d28-9776-4ac3dcd131bf/gettyimages-1465832641.jpg",
    "articleTitle": "Earth's Inner Core May Be Slowing Its Spin, Another Study Suggests",
    "articleIntroduction": "Sections New research adds evidence to the controversial idea that the hot, solid ball at the center of our planet has been reducing its speed for years as part of an oscillating cycle Rudy Molinek Mass Media Fellow, AAAS",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/aMUxnfveeuH0S3o9lnQdEnVmCyw=/1000x750/filters:no_upscale():focal(3623x2415:3624x2416)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/80/ba/80ba370d-292e-4d28-9776-4ac3dcd131bf/gettyimages-1465832641.jpg\" alt=\"an illustration of half of Earth, its layers sticking out in sequence, showing the inner core, outer core, mantle and crust. the milky way is in the background\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  A new study adds evidence to the idea that Earth's inner core is slowing its spin, though still rotating in the same direction as the planet. <span class=\"credit\">KATERYNA KON / SCIENCE PHOTO LIBRARY via Getty Images</span>\n </figcaption>\n</figure><p>The only way to know firsthand would be to take a real Journey to the Center of the Earth—but for now, a new study suggests our planet’s inner core might be spinning more slowly than it used to.</p>\n<p>The Earth’s inner core, a solid ball of iron and nickel about 70 percent of the size of the moon, rotates along with the rest of the planet, but scientists disagree about whether it might spin at a slightly slower, faster or equal speed, compared to the outer layers. The study, published in June in the journal Nature, uses seismic waves to add evidence for the idea that the inner core switches between spinning faster and slower than Earth’s crust.</p>\n<p>Such changes in the inner core’s spin could have a small impact on the Earth’s magnetic field—and they could, very marginally, alter the length of days up on the surface.</p>\n<p>The inner core is “a planet within a planet, so how it moves is obviously very important,” Xiaodong Song, a seismologist at Peking University in China, told the New York Times’ Robin George Andrews last year.</p>\n<figure class=\"article-image left\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/uPgMEKG7wYiTZIzvgcBT_jUOTYg=/fit-in/1072x0/filters:focal(2130x2130:2131x2131)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/8a/16/8a16572b-8df7-4157-986c-84c4e3e4eb29/gettyimages-188058517.jpg\" alt=\"Earth's Layers\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  An illustration of the interior structure of the planet. <span class=\"credit\">Leonello Calvetti / Stocktrek Images via Getty Images</span>\n </figcaption>\n</figure><p>But scientists have been struggling to pin down the specifics of the inner core’s motion. The controversy of whether or not the heart of the planet spins differently than the rest of the Earth reignited in January 2023, after Song and others proposed in Nature Geoscience that the core’s rotation oscillates in a 70-year cycle, alternating between leading and lagging the spin of the planet every 35 years. The most recent switch, from faster to slower than the outer part of the Earth, occurred about 15 years ago, according to those researchers.</p>\n<p>“This paper shows that the evidence for [faster] rotation is strong before about 2009 and basically dies off in subsequent years.” Paul Richards, a seismologist at Columbia University who was not involved with either paper, told the Washington Post’s Carolyn Y. Johnson in 2023.</p>\n<p>Not all scientists who study the interior of the planet agreed, however. Dongdong Tian, a seismologist at the China University of Geosciences, and Lianxing Wen, a geoscientist at Stony Brook University, wrote in a comment to the journal Geophysical Research Letters that fluctuations on the surface of the inner core could explain the observed changes, even if its spin was constant.</p>\n<p>Now, the new study provides support in favor of last year’s paper, suggesting the inner core has been decreasing its speed since about 2008—and it fuels further debates on the nature of Earth’s center.</p>\n<p>Researchers have no way of directly observing the planet’s innermost layers, so they instead rely on tracking the energy released by earthquakes. These seismic events generate waves of energy that pass through the Earth’s crust, mantle and core.</p>\n<figure class=\"article-image right\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/W88IrChbfvN7rboFsOhU2lDMITg=/fit-in/1072x0/filters:focal(494x725:495x726)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/e0/96/e096f6b3-548a-432b-9353-9cc5868a3376/screenshot_2024-06-27_at_115054am.png\" alt=\"Earthquake path\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  The path of seismic waves traced by the researchers, from the South Sandwich Islands (SSI) to the seismometers in northern North America. The inset image in the bottom left shows the paths of the seismic waves through the inner core (IC), outer core (OC) and mantle inside the planet. <span class=\"credit\">Wei Wang et al., <em>Nature</em<p>To view these waves, geologists use a tool called a seismometer to record the shaking of the Earth’s surface that’s generated by an earthquake. The instrument produces wiggles on a line graph, which they call waveforms. The researchers understood that if they tracked waveforms from seismic waves that passed along the same path through the center of the Earth in different years, they might be able to see how the inner structure of the planet is evolving over time.</p>\n<p>For the study, they observed patterns in the waveforms from 121 earthquakes that originated in the South Sandwich Islands near Antarctica from 1991 to 2023. These were recorded on a seismometer in Alaska after traveling through the Earth’s interior. If the inner core is rotating at a different speed than the layers above it, then the repeated seismic waves should have passed through different areas of the inner core during the 32-year period, leading to differences in the detected waveforms, even while they take the same overall path through the planet, per Science News’ Nikk Ogasa.</p>\n<p>But if the inner core was shifting its speed in a cycle, some of these waveforms would repeat. And sure enough, the team was able to match more than 25 patterns before and after 2008, showing a symmetry they say is explained by a recent slowing of the inner core’s speed.</p>\n<p>“When I first saw the seismograms that hinted at this change, I was stumped,” study co-author John Vidale, an earth scientist at the University of Southern California, says in a statement. “But when we found two dozen more observations signaling the same pattern, the result was inescapable. The inner core had slowed down for the first time in many decades.”</p>\n<p>Still, not everyone is convinced. Wen tells Science News that even with the new study, “nothing has changed”—he maintains that the expanding and contracting of the inner core’s surface is significant enough to explain the patterns observed in the waveforms.</p>\n<p>Debates like these tend to polarize the scientific community. But Hrvoje Tkalčić, a geophysicist at the Australian National University who was not involved with the study, tells Science News “it is very likely the truth is somewhere in between.” To try to understand the unreachable depths of Earth’s interior, scientists tend to make a lot of assumptions, he says. “We need more data to find the ultimate truth.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4642;isTranslateFinish=>0",
    "articleId": "1862755299073495056",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/volcanic-ash-preserved-trilobite-fossils-in-surprising-detail-at-prehistoric-pompeii-180984629/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/3b/d8/3bd8a090-c6cb-4f86-9820-d4fab0c6ba7a/trilobite.jpg",
    "articleTitle": "Volcanic Ash Preserved Trilobite Fossils in Surprising Detail at 'Prehistoric Pompeii'",
    "articleIntroduction": "Sections The specimens date to more than 500 million years ago and provide new insights into trilobite anatomy, revealing previously unseen features Will Sullivan Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/VZUMaEfJd_fd-tjknQlQpuddvNA=/1000x750/filters:no_upscale():focal(350x350:351x351)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/3b/d8/3bd8a090-c6cb-4f86-9820-d4fab0c6ba7a/trilobite.jpg\" alt=\"illustrated trilobites of two species swim as a cloud of volcanic ash approaches from a distant peak\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  An artist's rendition of the volcanic eruption that preserved several trilobite fossils in ash more than 500 million years ago. <span class=\"credit\">© Prof. A. El Albani, Univ. Poitiers</span>\n </figcaption>\n</figure><p>Scientists have uncovered intricately preserved fossils of trilobites that are providing new insights into the extinct invertebrates’ anatomy.</p>\n<p>The animals had been buried in modern-day Morocco after volcanic ash blanketed them underwater more than 500 million years ago. This preservation created 3D fossils that revealed several new features of trilobites, researchers reported Thursday in the journal Science.</p>\n<p>“My jaw fell onto the desk,” John Paterson, a co-author of the study and paleontologist at the University of New England in Australia, tells New Scientist’s James Woodford. “I have never seen the level of detail preserved in these fossil trilobites. They are absolutely, no question, the best-preserved trilobites ever found.”</p>\n<p>“The clarity of the preservation is astonishing and is of fundamental importance,” Nigel Hughes, a paleontologist at the University of California, Riverside, who did not contribute to the findings, says to Science News’ Lucas Van Wyk Joel. It “unequivocally confirms a number of conjectures made based on less well-preserved material, which demonstrates the power and importance of exceptional preservation.”</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/nu8tGEUiKGRQX-Tcyxf_1oMTCds=/fit-in/1072x0/filters:focal(250x167:251x168)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/fd/cf/fdcf54ac-7363-4143-bcc3-dc329361793b/trilobite_fossil-article.jpg\" alt=\"A 3D reconstruction of a trilobite fossil\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  A reconstruction of a trilobite's head and body. Volcanic ash rapidly preserved the inverbrates, capturing features of their anatomy never seen before in trilobite fossils. <span class=\"credit\">© Arnaud MAZURIER, IC2MP, Univ. Poitiers</span>\n </figcaption>\n</figure><p>Trilobites were prehistoric marine invertebrates with distinctive exoskeletons on their backs that lived in sediment, on the sea floor or in open water. They appeared 520 million years ago and persisted for some 300 million years—around 1,000 times longer than Homo sapiens have lived so far—until they disappeared during the Permian mass extinction that wiped out roughly 90 percent of life on Earth.</p>\n<p>Paleontologists have discovered more than 20,000 species of trilobites. But the vast majority of these fossils have preserved only their hard, outer skeletons—and scientists still don’t know very much about the animals’ softer interiors, per the study.</p>\n<p>But the Moroccan volcano eruption, described in a statement as “prehistoric Pompeii,” created unusually detailed fossils. The trilobites died quickly under the ash and were rapidly preserved when the volcanic eruption trapped them underwater.</p>\n<p>The water cooled the ash before it hit the trilobites, allowing it to encase the invertebrates instead of burning them, Robert Gaines, a co-author of the study and geologist at Pomona College, tells Science News.</p>\n<p>“Volcanic ash is so fine grained, like talcum powder, that it can mold the tiniest anatomical features on the surface of these animals,” Paterson says to the New York Times’ Jack Tamisiea.</p>\n<figure class=\"article-image left\"><img src=\"https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/e9/c1/e9c180ac-cea2-44b2-baec-601807e07c4b/ezgif-5-3a01d442e1.gif\" alt=\"a gif of 3D model of one of the trilobite specimens spinning\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  Researchers created 3D models of the preserved trilobites using micro-C.T. scans and X-ray imaging. <span class=\"credit\">Greg Edgecombe</span>\n </figcaption>\n</figure><p>The team used computer modeling of X-ray slices of the fossils to study the trilobites’ anatomy in 3D. They found spines on the insides of the animals’ appendages that would have allowed them to tear up their prey as they moved the food toward their mouths. In one of the specimens, the digestive tract is also incredibly well-preserved, suggesting it ingested ash before it died.</p>\n<p>From the detailed fossils, researchers also got a clear view of appendages around the mouth, including a fleshy lobe in front of the mouth called a labrum, which helps process food.</p>\n<p>“The labrum has long been hypothesized to exist in trilobites, but never observed in fossils,” Paterson tells the New York Times.</p>\n<p>Beyond providing new insights into trilobites’ structure, the study also demonstrates that volcanic ash deposited in water can be a promising place to look for fossils.</p>\n<p>“I think pyroclastic deposits should become new targets for study, given their exceptional potential for trapping and preserving biological remains, including delicate soft tissues,” Abderrazak El Albani, a co-author of the study and a geologist at the University of Poitiers in France, says to BBC Wildlife Magazine’s Daniel Graham.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4643;isTranslateFinish=>0",
    "articleId": "1862755299073495057",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/what-killed-the-last-woolly-mammoths-scientists-say-it-wasnt-inbreeding-180984632/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/03/54/0354cbb8-1c5f-4d56-856b-1789f070550b/mammoth-tusk-on-wrangel-island-2017-photo-love-dalen-scaled.jpg",
    "articleTitle": "What Killed the Last Woolly Mammoths? Scientists Say It Wasn't Inbreeding",
    "articleIntroduction": "Sections New research suggests some catastrophic event—such as a natural disaster or a virus—killed the world’s last known population of mammoths on Wrangel Island Sarah Kuta Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/NWJ6BLjQOsyn8HZQA5bsdVqu52M=/1000x750/filters:no_upscale():focal(1280x817:1281x818)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/03/54/0354cbb8-1c5f-4d56-856b-1789f070550b/mammoth-tusk-on-wrangel-island-2017-photo-love-dalen-scaled.jpg\" alt=\"Mammoth tusk poking out of the ground\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  Tusks and other fossilized remains are all that's left of the woolly mammoths that lived on Wrangel Island thousands of years ago. <span class=\"credit\">Love Dalén</span>\n </figcaption>\n</figure><p>Roughly 10,000 years ago, a small group of woolly mammoths found themselves stuck on an island off the coast of Siberia. While their mainland peers disappeared, this isolated herd multiplied. They became the only surviving members of their species and thrived for around 6,000 years—until they, too, died out.</p>\n<p>But what killed the last known population of woolly mammoths? Some have previously speculated that inbreeding snuffed out the Wrangel Island colony. But new research suggests otherwise.</p>\n<p>The Wrangel Island mammoths did have low genetic diversity—and individual creatures suffered from genetic diseases—but that’s not what killed them, according to a new paper published Thursday in the journal Cell.</p>\n<p>“We can show that, in all likelihood, inbreeding and genetic diseases did not cause the population to gradually decline towards extinction,” says study co-author Love Dalén, an evolutionary geneticist at the Center for Paleogenetics, a collaboration between Stockholm University and the Swedish Museum of Natural History, to New Scientist’s James Woodford. “The population was doing OK despite the inbreeding.”</p>\n<p>Scientists reached this conclusion by analyzing ancient DNA. The team studied the genomes of 14 individuals that lived on Wrangel Island between 4,333 and 9,219 years ago. Then, they compared those to the genomes of seven mammoths that lived on mainland Siberia until 12,158 years ago. Collectively, the 21 genomes gave them insights into approximately 50,000 years of genetic history.</p>\n<p>While they found that the island-dwelling mammoths acquired some minor genetic mutations, any anomalies that would have caused major problems were gradually eliminated from the population. These mutations, as a result, could not have caused the species to go extinct, the researchers say. Most likely, that’s because the affected individuals didn’t—or couldn’t—reproduce.</p>\n<p>Even with mutations from inbreeding off the table, researchers can’t pinpoint exactly what killed the Wrangel Island mammoths. Humans likely weren’t responsible, as they didn’t arrive on the island until 400 years later. But the team suggests the creatures died in an unlucky incident—perhaps because of a novel virus or natural disaster, like an Arctic volcano eruption or a tundra fire.</p>\n<p>“It was probably just some random event that killed them off, and if that random event hadn’t happened, then we would still have mammoths today,” Dalén says in a statement.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/Y11AZPJ4oBGT5LCln-vZ57zpvNA=/fit-in/1072x0/filters:focal(1280x859:1281x860)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/24/5d/245d6465-0fea-4047-9e89-7695604120bb/mammoth-team-on-wrangel-island-2017-photo-love-dalen-scaled.jpg\" alt=\"Team of people holding up a mammoth tusk in murky blue light\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  The team compared the genomes of 21 woolly mammoths, offering insights into 50,000 years of the creatures' genetic history. <span class=\"credit\">Love Dalén</span>\n </figcaption>\n</figure><p>Woolly mammoths once roamed throughout North America, Europe and Asia. But around 15,000 years ago, these behemoth creatures began to vanish—because of human hunting and habitat loss due to natural climate changes—until all that remained were a few small herds living on islands.</p>\n<p>One group ended up on Wrangel Island, a landmass about the size of Delaware that got cut off from mainland Siberia by rising sea levels caused by melting glaciers.</p>\n<p>Their isolation ended up being a blessing in disguise. Wrangel Island had no predators—including humans—and no other grazing animals, which gave the woolly mammoths carte blanche to munch and reproduce freely. Within just 20 generations, the colony ballooned from eight breeding individuals to between 200 and 300 mammoths.</p>\n<p>“Wrangel Island was a golden place to live,” Dalén tells the New York Times’ Carl Zimmer.</p>\n<p>But island life was not all good. Without access to other herds, the isolated woolly mammoths were inbreeding. Their low genetic diversity meant individual mammoths probably suffered from inherited diseases. Since no predators inhabited the island with them, they were able to survive in spite of their poor health—until whatever cataclysmic event took place that eventually killed them.</p>\n<p>“Based on our results, the extinction must have happened rapidly,” the study’s co-authors write for the Conversation.</p>\n<p>Not everyone is convinced by the findings. Even minor genetic mutations could have made the woolly mammoths less resilient in the face of other threats, like climate change or disease. So, it’s still possible that inbreeding contributed to their demise.</p>\n<p>“It is really good evidence against the [genetic] meltdown model, but it doesn’t completely exclude that model,” says Vincent Lynch, an evolutionary biologist at the University at Buffalo who was not involved with the research, to Science News’ Claire Yuan.</p>\n<p>More broadly, however, the findings could be useful for modern-day conservationists as they try to save endangered or vulnerable species facing extinction. When considering how to help populations rebound, they should make genetic diversity a top priority, according to the researchers.</p>\n<p>“Mammoths are an excellent system for understanding the ongoing biodiversity crisis and what happens from a genetic point of view when a species goes through a population bottleneck,” says study co-author Marianne Dehasque, also an evolutionary geneticist at the Center for Paleogenetics, in the statement.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4644;isTranslateFinish=>0",
    "articleId": "1862755299073495058",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/iss-astronauts-forced-to-briefly-take-shelter-as-russian-satellite-suddenly-breaks-up-in-orbit-180984626/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/e1/13/e11310c8-6874-4f1f-8a89-a06cc84c9338/geostationary_orbit.jpg",
    "articleTitle": "ISS Astronauts Forced to Briefly Take Shelter as Russian Satellite Suddenly Breaks Up in Orbit",
    "articleIntroduction": "Sections Officials are unsure why the satellite fractured unexpectedly, splintering into nearly 200 pieces Christian Thorsberg Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/ws0AVmWIuiv0fqWevHw6u67wHXY=/1000x750/filters:no_upscale():focal(960x549:961x550)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/e1/13/e11310c8-6874-4f1f-8a89-a06cc84c9338/geostationary_orbit.jpg\" alt=\"illustrated debris and satellites float through space, with Earth visible at the top right\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  An illustration of debris and satellites in the geostationary ring around Earth. <span class=\"credit\">ESA / ID&amp;Sense / ONiRiXEL under CC BY-SA 3.0 IGO</span>\n </figcaption>\n</figure><p>A decommissioned Russian satellite in low-Earth orbit unexpectedly splintered into more than 100 pieces on Wednesday, temporarily sending International Space Station (ISS) astronauts into precautionary shelters.</p>\n<p>The satellite, called Resurs-P1, was roughly 220 miles above Earth’s surface when it broke up. While “no immediate threats” were detected, according to a statement from U.S. Space Command, the nine-person crew aboard the ISS—which orbits roughly 250 miles above Earth—briefly sheltered within three docked spacecraft out of an abundance of caution. Two astronauts went into the Boeing Starliner, which is experiencing an extended stay at the station, while the others went into SpaceX’s Crew Dragon and the Russian Soyuz capsules.</p>\n<p>After about an hour, all were cleared to resume normal operations—which likely involved getting back to bed, as the incident occurred during the astronauts’ typical sleep period.</p>\n<p>It is currently unclear why the satellite suddenly fragmented. The event, detected by LeoLabs, a U.S.-based space-tracking firm, has so far gone unacknowledged by the Russian space agency, Roscosmos. Scientists speculated a technical malfunction caused the satellite’s explosion or that it collided with another piece of space junk.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/uOYN8moMC3xH7mw2jKhC5x8Kocg=/fit-in/1072x0/filters:focal(1125x729:1126x730)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/8e/e4/8ee404ea-ebf8-40d2-9e2b-2008f54e3390/maks_airshow_2013_ramenskoye_airport_russia_525-06.jpg\" alt=\"A model of the Resurs-P1 spacecraft\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  A model of the Resurs-P1 spacecraft, which on Wednesday fractured into more than 100 pieces in low-Earth orbit. <span class=\"credit\">Vitaly V. Kuzmin via Wikipedia Commons under <a href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.en\" target=\"_blank\">CC BY-SA 4.0</a></span>\n </figcaption>\n</figure><p>Perhaps more concerningly, there is also the possibility that its destruction was deliberate—maybe as a follow-up to Russia’s 2021 anti-satellite (ASAT) missile test, in which the country intentionally destroyed a defunct satellite, to the chagrin of the international community. During the 88-minute window in which Resurs-P1 broke apart, it did pass above the rocket site that launched the 2021 test. However, in 2021 Russia gave advance notice of the event; there was seemingly no message prior to the fragmentation of Resurs-P1, and no known tracking systems picked up any signals of a launch.</p>\n<p>“I can’t rule it out at this point, but I also can’t rule in,” Jonathan McDowell, an astronomer at the Center for Astrophysics, Harvard & Smithsonian, tells the New York Times’ Katrina Miller.</p>\n<p>“I find it hard to believe they would use such a big satellite as an ASAT target,” McDowell adds to Reuters’ Joey Roulette. “But, with the Russians these days, who knows?”</p>\n<p>On Thursday afternoon, LeoLabs announced it had detected at least 180 pieces of the satellite floating in space, adding to the growing density of space junk within low-Earth orbit.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/n7F49RCSHkVQgmVNB8CgLbKKLIw=/fit-in/1072x0/filters:focal(1500x1121:1501x1122)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/9b/44/9b441ce6-7822-4dec-aa8a-130262d9d1d2/iss1.jpg\" alt=\"An artist's illustration of the International Space Station, passing over Florida and the Bahamas.\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  An artist's illustration of the International Space Station, passing over Florida and the Bahamas. <span class=\"credit\">NASA</span>\n </figcaption>\n</figure><p>Currently, 25,000 pieces of human-made debris measuring four inches or larger float within the upper layers of Earth’s atmosphere. Totaling all the objects larger than one millimeter brings this number to over 100 million—increasing the likelihood of crash risks and damage to future launches and projects.</p>\n<p>Added to this crowd are the roughly 7,560 operational satellites orbiting Earth—providing internet, communications, military and imaging functionalities. This hardware can be damaged by collisions with space debris—even tiny pieces become dangerous projectiles when traveling at high velocities in orbit.</p>\n<p>“Due to the low orbit of this [new] debris cloud, we estimate it’ll be weeks to months before the hazard has passed,” LeoLabs tells Reuters in a statement.</p>\n<p>Resurs-P1 was launched in June 2013 by Russia to capture Earth imagery related to agriculture, weather and transportation. It was decommissioned in late 2021, and had since been drifting within Earth’s orbit, slowly moving closer to an eventual demise upon re-entry into the atmosphere.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4645;isTranslateFinish=>0",
    "articleId": "1862755299073495063",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/two-massive-asteroids-will-fly-past-earth-this-week-heres-what-to-know-180984616/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/90/df/90dfeb2c-1659-4b56-969c-9c4255f9c2f7/space_safety_programme_-_near_earth_objects.jpg",
    "articleTitle": "Two Massive Asteroids Will Fly Past Earth This Week. Here's What to Know",
    "articleIntroduction": "Sections Within 42 hours of each other, the pair of large asteroids, which both have no chance of impacting our planet, will approach Earth as they orbit the sun Christian Thorsberg Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/lIz8h4FCyAyHEr4s2U4X6udGxbs=/1000x750/filters:no_upscale():focal(1750x1083:1751x1084)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/90/df/90dfeb2c-1659-4b56-969c-9c4255f9c2f7/space_safety_programme_-_near_earth_objects.jpg\" alt=\"illustration of the earth, a massive asteroid, and a smaller asteroid\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  The European Space Agency's Planetary Defense Office tracks and observes near-Earth objects passing by our planet, such as those shown in this illustration.&nbsp; <span class=\"credit\">ESA - P.Carril</span>\n </figcaption>\n</figure><p>This week, two massive asteroids will pass closely by Earth just days apart—one on Thursday afternoon and one on Saturday morning—in time to ring in World Asteroid Day, celebrated annually on June 30, with a particularly special showing.</p>\n<p>Both space rocks have a zero percent chance of hitting our planet, and that should come as a relief: The asteroids are so large that an impact by the first would be civilization-ending, and the second could destroy a city. But their closeness and likelihood of being visible—for those with telescopes—will offer astronomers and citizen scientists an exciting opportunity to catch a glimpse as they fly by.</p>\n<p>A gargantuan space rock</p>\n<figure class=\"article-image \"><img src=\"https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/76/5d/765d693b-88b5-4296-8a22-c88131d9b51c/asteroid_415029_2011_ul21_flies_past_earth.gif\" alt=\"A visualization of asteroid&nbsp;(415029) 2011 UL21 passing by Earth on Thursday, June 27.\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  A visualization of asteroid&nbsp;(415029) 2011 UL21 passing by Earth on Thursday, June 27 <span class=\"credit\">ESA</span>\n </figcaption>\n</figure><p>At approximately 4:14 p.m. Eastern time on Thursday afternoon, the bigger of the two asteroids—called (415029) 2011 UL21—will pass Earth at a distance more than 17 times farther than our moon, or more than four million miles away. Still, at 7,600 feet long, it is one of the largest space rocks to come that close within the past 125 years.</p>\n<p>Discovered in October 2011, the asteroid is larger than 99 percent of near-Earth objects (NEOs), though roughly ten times smaller than the Vredefort asteroid—the largest to ever hit Earth—and about five times smaller than the rock that wiped out the dinosaurs. Its elliptical orbit around the sun is steeply tilted, which is unusual for asteroids of its size, and it completes 11 solar revolutions every 34 Earth years.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/w_lZ3kMmdqvXEJB7iFHj0Nmyyv0=/fit-in/1072x0/filters:focal(960x549:961x550)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/64/a1/64a18566-d671-4df4-abd6-6f07042ed7a1/close_approach_of_asteroid_415029_2011_ul21.png\" alt=\"a graphic with details on the asteroid's approach: 6,634,850 km away, on june 27 at 20:14 UTC, discovered october 17, 2011\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  On Thursday afternoon, the massive asteroid (415029) 2011 UL21 will pass by Earth at roughly four million miles away. <span class=\"credit\">ESA</span>\n </figcaption>\n</figure><p>As the asteroid passes our planet, the Virtual Telescope Project will stream live programming, so you can witness the rock’s approach wherever you are. If you’d rather spot it yourself, (415029) 2011 UL21 will be visible with small telescopes through Sunday, appearing brightest on Friday, writes EarthSky’s Eddie Irizarry.</p>\n<p>A ‘city-killer’ asteroid</p>\n<figure class=\"article-image \"><img src=\"https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/5e/9a/5e9aef01-94d6-43a8-90aa-f4e77017b873/asteroid_2024_mk_flies_past_earth.gif\" alt=\"A visualization of asteroid 2024 MK flying by Earth on Saturday, June 29.\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  A visualization of asteroid 2024 MK flying by Earth on Saturday, June 29 <span class=\"credit\">ESA</span>\n </figcaption>\n</figure><p>On Saturday morning, at 9:46 a.m. Eastern time, the smaller asteroid named 2024 MK will fly significantly closer to Earth, passing at about three-fourths the distance to the moon. Those with strong binoculars or a telescope might be able to identify the asteroid—which is between 400 and 850 feet long—as it rushes across the sky and appears as a small beacon of light. Those in Hawai’i or South America, astronomers say, will have the best view, though it will also be visible from the southern United States.</p>\n<p>“The object will be moving fast, so you have to have some skills to spot it,” Juan Luis Cano, a member of the Planetary Defense Office at the European Space Agency, tells the New York Times’ Robin George Andrews.</p>\n<p>The asteroid is at least double the size of the space rock for which World Asteroid Day was founded—the rock responsible for the 1908 Tunguska event, in which a roughly 160-foot-long asteroid crashed into a remote region of Siberia, wiping out 800 square miles of forest and releasing energy equivalent to 185 Hiroshima bombs.</p>\n<p>Each year, astronomers recognize World Asteroid Day on the anniversary of this event. The space-focused holiday is supported by the United Nations to raise public awareness about the hazard of asteroid strikes.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/REecD3SjVmEk5PD_S7bx3L1-CUc=/fit-in/1072x0/filters:focal(960x549:961x550)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/82/09/8209c674-fa8e-4000-b1cc-5ebfde771934/close_approach_of_asteroid_2024_mk.png\" alt=\"a graphic with details on 2024 MK's approach: 290,000 km away, on june 29 at 13:46 UTC, discovered june 16, 2024\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  The asteroid 2024 MK will pass closley by Earth on Saturday morning, and may be viewable with strong binoculars or a telescope. <span class=\"credit\">ESA</span>\n </figcaption>\n</figure><p>What does this mean for planetary defense?</p>\n<p>2024 MK was discovered on June 16—only about two weeks before its closest approach to Earth. This timeline “highlights the ongoing need to improve our ability to detect and monitor potentially hazardous near-Earth objects,” according to a statement from the European Space Agency.</p>\n<p>The European Space Agency’s Planetary Defense Office continues to discover and track the passage of asteroids and other NEOs. But “the case of 2024 MK is yet another reminder about the fact that there are a lot of large objects still to be found,” Cano tells the New York Times.</p>\n<p>Currently, no known asteroid is on a path to impact Earth within the next 1,000 years. But there will be some close calls, in the near and more distant future. In April 2029, a 1,100-foot-long asteroid named Apophis will fly within 20,000 miles of our planet. And again in 2089, 2011 UL21 will return along its orbit, coming about two and half times closer than its approach on Thursday.</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4646;isTranslateFinish=>0",
    "articleId": "1862755299073495066",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/extreme-wildfires-became-twice-as-frequent-and-intense-in-20-years-study-finds-180984599/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/34/d8/34d88951-5941-4036-8f40-4d616a666e51/4971832860_bb48df3454_o.jpg",
    "articleTitle": "Extreme Wildfires Became Twice as Frequent and Intense in 20 Years, Study Finds",
    "articleIntroduction": "Sections As measured by satellites, wildfires have markedly increased in boreal and temperate conifer forests, and rising nighttime temperatures allow flames to keep burning intensely after dark Christian Thorsberg Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/WLfNftCqL3dtvBOrp3cjsURxHPA=/1000x750/filters:no_upscale():focal(1936x1309:1937x1310)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/34/d8/34d88951-5941-4036-8f40-4d616a666e51/4971832860_bb48df3454_o.jpg\" alt=\"The silhouette of a firefighter at a blaze at the Florida Panther National Wildlife Refuge.\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  A firefighter stands in a blaze at the Florida Panther National Wildlife Refuge in 2009. <span class=\"credit\"><a href=\"https://www.flickr.com/photos/usfwssoutheast/4971832860/in/photolist-8zkWGd-fT5pJR-weeeGG-vYVWVA-23QkHGU-2nDy1FQ-2nC7ota-2nCtZz3-2nHiTzD-2nCAwi1-2nDmXnf-2nEX66w-2joiKmN-WXCYzQ-e6Kp\" target=\"_blank\">USFWS / Josh O'Connor</a></span>\n </figcaption>\n</figure><p>Accelerated by human-caused climate change, both the frequency and intensity of the world’s most extreme wildfires have more than doubled over the past 20 years, a new study of satellite data suggests.</p>\n<p>The burning threatens to kindle a positive feedback loop, in which the carbon dioxide released during these fires contributes further to global warming, which in turn drives hot and dry conditions—making the landscape ripe for more infernos.</p>\n<p>Each of the last 12 months, from June 2023 through May 2024, has been the hottest month of its kind on record. And six of the last seven years have been the planet’s most intense for wildfires, the team found. In the study published Monday in the journal Nature Ecology and Evolution, they report that since 2003, the amount of extreme wildfires has increased by a factor of 2.2—and their intensity has risen by a factor of 2.3. Last year topped the charts for the most intense wildfires ever recorded.</p>\n<p>“The fingerprints of climate change are all over this rise,” Calum Cunningham, a pyrogeographer at the University of Tasmania in Australia and lead author of the study, tells the Guardian’s Damian Carrington. “We’ve long seen model projections of how fire weather is increasing with climate change. But now we’re at the point where the wildfires themselves, the manifestation of climate change, are occurring in front of our eyes. This is the effect of what we’re doing to the atmosphere, so action is urgent.”</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/PiIXAq3T1nizvPCiLBPd5DHPKDk=/fit-in/1072x0/filters:focal(2064x1170:2065x1171)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/48/aa/48aaefad-f4bc-41b7-bf07-68221b73011c/14503287131_1e74fa7acf_o.jpg\" alt=\"Aerial photo of the 2013 Alder Fire in Yellowstone National Park\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  The 2013 Alder Fire in Yellowstone National Park <span class=\"credit\"><a href=\"https://www.flickr.com/photos/npsclimatechange/14503287131/in/photolist-e6Kp96-o6B8YF-2mdCjVw-2jCG2nH-9Mv2jV-2jHYacs-9MxPUs-9Mv2dc-2gGBk8h-8Ar2nA-8jVvsK-29Nuqmj-e2eC1d-9MxPR1-2jG2FcV-oyhy9V-oY5g6v-6BchoH-9KjVh2-owfE85-\" target=\"_blank\">NPS</a></span>\n </figcaption>\n</figure><p>In the study, the scientists analyzed NASA satellite data for the top 0.01 percent of wildfires, ranked by the amount of energy released per day. They arrived at a sample size of about 2,900 of these extreme events between January 2003 and November 2023.</p>\n<p>They found that the number of fires occurring in temperate conifer forests, including spruce and pine forests in western North America, has increased 11.1 times over the past two decades.</p>\n<p>Boreal forests in northern parts of Russia and North America also experienced a sharp, 7.3-fold increase in the number of wildfires during the study period. In these ecosystems, the thawing of permafrost has also released carbon, contributing to the warming feedback loop that is helping to heat up the Arctic at least twice as quickly as the rest of the world.</p>\n<p>The Mediterranean, as well as Oceania and Australia, where the researchers are based, also experienced a disproportionate rise in fires.</p>\n<p>While cooler nights can provide a reprieve for firefighting efforts—and a barrier to the fire’s growth—nighttime temperatures have been rising, allowing fires to burn intensely after dark, the study found.</p>\n<p>“This kind of confirms what we’ve been observing, that the fire intensity is not dying down at night like we used to depend on,” Bobbie Scopa, an author and retired firefighter who was not involved in the research, tells the Washington Post’s Sarah Raza.</p>\n<p>The most intense wildfires are often the smokiest, posing downwind health risks to wildlife and nearby human communities.</p>\n<p>All of this smoke—along with clouds—likely obscured some of NASA’s satellite imagery, meaning fire intensity in the research has probably been underreported, Mark Parrington, a senior scientist at the European Union’s Copernicus Atmosphere Monitoring Service who was not involved in the study, tells the Guardian.</p>\n<p>According to an April report from the National Bureau of Economic Research, wildfire smoke has contributed to almost 16,000 excess deaths in the United States per year over the past decade. By 2050, this number could rise to nearly 28,000 per year under a high emission scenario.</p>\n<p>“Larger and more severe wildfires are one of the most obvious manifestations of a planet that is heating up,” Jennifer R. Marlon, a senior research scientist at the Yale School of the Environment, tells the New York Times’ Austyn Gaffney. “If we can help people better understand that connection, we may be able to build support for working more quickly to reduce the root causes of the problem—burning fossil fuels.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4647;isTranslateFinish=>0",
    "articleId": "1862755299073495068",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/jupiters-signature-red-spot-may-have-evolved-more-than-once-180984600/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/30/00/3000c3d2-1519-4375-a014-bcc8b5d5fed1/pia21985orig.jpg",
    "articleTitle": "Jupiter's Signature Red Spot May Have Evolved More Than Once",
    "articleIntroduction": "Sections The planet’s massive storm, known as the Great Red Spot, seems to be different from a spot first observed at roughly the same location in the 17th century, a new study finds Will Sullivan Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/dhalhTyNTt4tfMoKg8SdGRz8TFI=/1000x750/filters:no_upscale():focal(827x543:828x544)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/30/00/3000c3d2-1519-4375-a014-bcc8b5d5fed1/pia21985orig.jpg\" alt=\"Jupiter's Great Red Spot\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  Jupiter's Great Red Spot is a large storm that has persisted for at least 190 years. <span class=\"credit\">Enhanced Image by Gerald Eichstadt and Sean Doran (CC BY-NC-SA) based on images provided Courtesy of NASA / JPL-Caltech / SwRI / MSSS</span>\n </figcaption>\n</figure><p>Researchers may have resolved a mystery of the Great Red Spot, a massive storm swirling above Jupiter’s surface.</p>\n<p>The astronomer Giovanni Domenico Cassini first observed a vortex over the same region of Jupiter in 1665 and named it the ‘Permanent Spot’—but scientists have been unsure whether it was the same storm as the one seen today. In a new study published this month in Geophysical Research Letters, researchers analyzed historical observations of the spot and have determined that the two storms are probably different.</p>\n<p>“From the measurements of sizes and movements, we deduced that it is highly unlikely that the current Great Red Spot was the ‘Permanent Spot’ observed by Cassini,” Agustín Sánchez-Lavega, a planetary scientist at the University of the Basque Country in Spain who led the research, says in a statement. “The ‘Permanent Spot’ probably disappeared sometime between the mid-18th and 19th centuries, in which case we can now say that the longevity of the Red Spot exceeds 190 years.”</p>\n<p>Scott Bolton, a physicist at the Southwest Research Institute who wasn’t involved in the study, tells New Scientist’s Leah Crane that it’s difficult to make conclusions from the hand-drawn pictures the researchers partly relied on for early data about the spot.</p>\n<p>“What I think we may be seeing is not so much that the storm went away and then a new one came in almost the same place—it would be a very big coincidence to have it occur at the same exact latitude, or even a similar latitude,” Bolton says to New Scientist. “It could be that what we’re really watching is the evolution of the storm.”</p>\n<p>After Cassini first noticed Jupiter’s spot, astronomers continued to observe it until 1713. Then, the so-called Permanent Spot seemingly disappeared. “No astronomer of the time reported any spot at that latitude for 118 years,” Sánchez-Lavega tells Mashable’s Mark Kaufman. Another spot wasn’t reported until 1831, but scientists have been watching it ever since.</p>\n<p>The current spot has diminished from a length of 24,200 miles in 1879 to around 8,700 miles currently. But that’s still longer than the diameter of the Earth (just over 7,900 miles). The storm’s winds can reach up to 400 miles per hour, and scientists still aren’t sure how chemicals in the atmosphere might give it its red hue, according to NASA.</p>\n<p>For the new study, researchers turned to drawings of the original spot, as well as drawings of the new spot dating from 1831 to 1879, photographs from 1879 to 1980 and digital images from 1980 to 2023.</p>\n<p>“I love articles like this that delve into pre-photographic observations,” Michael Wong, a research scientist at the University of California, Berkeley, who did not contribute to the findings, says to CNN’s Ashley Strickland.</p>\n<p>The centuries of data allowed the scientists to analyze how the storms’ size and movement changed over time. Early drawings indicated that the Permanent Spot was much smaller than the current spot—meaning it would have needed to grow at a rate atypical for a Jovian storm to reach the size of the Great Red Spot in the 19th century, New Scientist writes. Plus, the storm now seems to be shrinking.</p>\n<p>The researchers also investigated possible explanations for how the Great Red Spot formed by running simulations of storm behavior in Jupiter’s atmosphere. The most likely scenario was that instability in the planet’s intense atmospheric winds produced the storm, per the statement.</p>\n<p>Future research will look into how the spot has remained relatively stable for a long period of time and how it might evolve going forward.</p>\n<p>“We do not know what the future of the [Great Red Spot] is,” Sánchez-Lavega tells Mashable. It could break apart if it continues to shrink, or “it may reach a stable size and last for a long time.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  },
  {
    "createBy": null,
    "createTime": "2024-12-09 23:11:14",
    "updateBy": null,
    "updateTime": "2024-12-28 18:35:42",
    "remark": "hiddenId=>4648;isTranslateFinish=>0",
    "articleId": "1862755299073495069",
    "articleTypeId": "Science",
    "articleUrl": "https://www.smithsonianmag.com/smart-news/these-stunning-butterflies-flew-2600-miles-across-the-atlantic-ocean-without-stopping-180984602/",
    "articleCover": "https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/b0/c3/b0c341da-9979-4fef-8ae7-1865608d7fe4/una_mariposa_cardera_a_punto_de_emprender_el_vuelo_autor_roger_vila.jpg",
    "articleTitle": "These Stunning Butterflies Flew 2,600 Miles Across the Atlantic Ocean Without Stopping",
    "articleIntroduction": "Sections Researchers combined several lines of evidence to solve the mystery of why a group of painted ladies, which do not live in South America, were found fluttering on a beach in French Guiana Sarah Kuta Daily Correspondent",
    "articleContent": "<figure class=\"article-image lead-article-image\"><img src=\"https://th-thumbnailer.cdn-si-edu.com/D5Rsy5CpB5aX2PKXSTt7GOrnp6Q=/1000x750/filters:no_upscale():focal(2117x1250:2118x1251)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/b0/c3/b0c341da-9979-4fef-8ae7-1865608d7fe4/una_mariposa_cardera_a_punto_de_emprender_el_vuelo_autor_roger_vila.jpg\" alt=\"Orange, black and white butterfly with open wings on a plant\" itemprop=\"image\">\n <figcaption class=\"caption\">\n  Painted ladies are known for making long migrations over land. <span class=\"credit\">Roger Vila</span>\n </figcaption>\n</figure><p>Gerard Talavera was walking on a beach in French Guiana in October 2013 when he came across a spectacle that stopped him in his tracks: about ten butterflies fluttering around with tattered wings.</p>\n<p>These were not just any butterflies. They were painted ladies (Vanessa cardui), a striking orange, black and white species that’s common around the world, but not usually found in South America. He wondered how the insects traveled so far from their typical range.</p>\n<p>Painted ladies regularly migrate up to 9,000 miles from Europe to sub-Saharan Africa. But on that journey, they stop along the way to rest and refuel. Reaching South America would have required crossing the Atlantic Ocean with no respite.</p>\n<p>Talavera, an entomologist at the Botanical Institute of Barcelona, and his colleagues have spent the last decade investigating this question. And now, they think they might have the answer.</p>\n<p>The butterflies likely made the 2,600-mile trek across the Atlantic from West Africa with help from favorable wind conditions, the researchers report Tuesday in the journal Nature Communications.</p>\n<p>“This is a brilliant piece of biological detective work,” says David Lohman, an evolutionary ecologist at the City College of New York who was not involved with the study, to the New York Times’ Monique Brouillette.</p>\n<figure class=\"article-image \"><img src=\"https://th-thumbnailer.cdn-si-edu.com/xyv_q7w1CP5DhFiOgym8koWw2Ds=/fit-in/1072x0/filters:focal(1044x915:1045x916)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/86/72/86727ab7-3437-42d6-9b6d-16a7e837bfba/una_mariposa_cardera_libando_nectar_de_una_flor_autor_gerard_talavera.jpg\" alt=\"Orange, black and white butterfly resting on a green plant\" loading=\"lazy\">\n <figcaption class=\"caption\">\n  The butterflies were only able to make the trek across the Atlantic with help from the wind. <span class=\"credit\">Gerard Talavera</span>\n </figcaption>\n</figure><p>Though migrating insects are numerous, they’re difficult for scientists to track. Researchers cannot affix tracking devices like they do with other creatures, because the hardware is often too large and too heavy to be carried by insects’ small, lightweight bodies. They can use radar, but only for monitoring specific regions.</p>\n<p>Instead, scientists have historically relied on observations from citizen scientists to piece together insects’ migratory routes. But this method is not perfect and still hinges primarily on educated guesswork.</p>\n<p>To figure out how the painted ladies ended up in French Guiana, researchers approached the question from many angles. They looked at weather data for the weeks leading up to the butterflies’ arrival and saw that wind conditions could have supported a voyage from Africa to South America.</p>\n<p>They also sequenced the butterflies’ genomes and learned that they were relatives of insects from Africa and Europe, which helped them rule out the possibility that the migrants had flown from North America. In addition, they analyzed isotopes in the butterflies’ wings, which can point to their area of origin—this suggested they were born in western Europe and western Africa.</p>\n<p>Providing yet another line of evidence, the team sequenced the DNA of pollen grains stuck to the butterflies’ bodies. This allowed them to identify the plants the creatures had recently visited—Guiera senegalensis and Ziziphus spina-christi, two shrub species that only flower at the end of West Africa’s rainy season.</p>\n<p>Taken together, their sleuthing strongly suggests the painted ladies flew across the Atlantic Ocean, a feat that’s never been recorded before.</p>\n<p>“Combining these techniques is really helping and is getting us to places where we couldn’t go before,” Talavera tells National Geographic’s Jason Bittel.</p>\n<p>The wind was a particularly important factor in the butterflies’ journey, which the scientists estimate took between five and eight days. The same air currents—known as the Saharan Air Layer—are responsible for blowing dust from Africa’s Sahara Desert to South America, where it helps fertilize the Amazon River basin. Sometimes, the dust blows all the way to Florida, where it can temporarily keep hurricanes at bay.</p>\n<p>Now, scientists are learning that the Saharan Air Layer could be important for insects, too.</p>\n<p>“The butterflies could only have completed this flight using a strategy alternating between active flight, which is costly energetically, and gliding the wind,” says study co-author Eric Toro-Delgado, a biologist at the Institute of Evolutionary Biology in Spain, in a statement. “We estimate that without wind, the butterflies could have flown a maximum of 780 km [485 miles] before consuming all their fat and, therefore, their energy.”</p>\n",
    "publishTime": "2024-12-09",
    "articleSource": null,
    "auditStatus": 1,
    "sortWeight": 0,
    "tags": null,
    "clickCount": null,
    "likeCount": null,
    "collectCount": null
  }
])
const total = ref(10);
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  articleTypeId: ''
});

</script>

<style lang="scss" scoped>
/* 基础样式 */
.app-container {
  padding: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;

  /* 覆盖 Element Plus 默认样式 */
  .el-header {
    padding: 0 !important;
    flex-shrink: 0; /* 防止头部被压缩 */
  }

  .el-main {
    padding: 0 !important;
    overflow-y: auto; /* 主体滚动 */
    margin-top: 60px; // 与 header 高度一致，防止被遮挡

    @media (max-width: 768px) {
      margin-top: 50px;
    }
  }
}

/* 头部通用样式 */
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  //background: #409EFF;
  //color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  .header-content {
    //padding: 0 20px;
    height: 60px;
    //max-width: 1200px;
  }
}

/* PC端头部 */
.logo {
  padding: 5px;
  width: 80px;
  height: 60px;
}

/* 移动端logo */
.mobile-logo {
  width: 50px;
  height: 30px;
}

/* 移动端头部 */
.mobile-header {
  height: 50px;

  .header-content {
    height: 50px;
    padding: 0;
  }
}

/* 头部菜单样式 */
.header_menu {
  // PC端菜单样式
  font-size: 18px;
}

/* 移动端右侧菜单样式 */
.right_header_menu {
  background: transparent !important;
  border: none !important;

  @media (max-width: 768px) {
    /* 移动端菜单项紧凑间距 */
    :deep(.ant-menu-horizontal),
    :deep(.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu-horizontal .ant-menu-submenu),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-submenu) {
      padding-inline: 2px !important;
      padding-left: 1px !important;
      padding-right: 1px !important;
    }

    :deep(.ant-menu-item) {
      //color: white !important;
      font-size: 10px !important; /* 移动端更小字体 */
      padding: 0 4px !important;
      margin: 0 2px !important;
      line-height: 50px !important; /* 移动端头部高度 */

      span {
        font-size: 10px !important;
        white-space: nowrap !important;
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.1) !important;
      }
    }

    /* 第一个菜单项去掉左边距，最后一个去掉右边距 */
    :deep(.ant-menu-item:first-child) {
      margin-left: 0 !important;
    }

    :deep(.ant-menu-item:last-child) {
      margin-right: 0 !important;
    }

    /* 徽章样式优化 */
    :deep(.el-badge) {
      .el-badge__content {
        font-size: 8px !important;
        padding: 0 4px !important;
        height: 12px !important;
        line-height: 12px !important;
      }
    }
  }

  /* PC端样式 */
  @media (min-width: 769px) {
    :deep(.ant-menu-item) {
      color: white !important;
      font-size: 14px !important;
      padding: 0 12px !important;
      line-height: 60px !important;

      &:hover {
        background-color: rgba(255, 255, 255, 0.1) !important;
      }
    }
  }
}

.mobile_header_menu {
  // 移动端菜单基础样式

  @media (max-width: 992px) {
    font-size: 20px;
    display: flex;
    gap: 12px; /* 菜单项之间留出 12px 间距 */
  }

  @media (max-width: 768px) {
    font-size: 12px; /* 移动端可以稍微小一点 */
    display: flex;
    gap: 0px; /* 移动端间距可以小一点 */

    /* 更强力地覆盖 Ant Design 菜单项样式 */
    :deep(.ant-menu-horizontal),
    :deep(.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu-horizontal .ant-menu-submenu),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-item),
    :deep(.ant-menu.ant-menu-horizontal .ant-menu-submenu) {
      padding-inline: 2px !important;
      padding-left: 2px !important;
      padding-right: 2px !important;
    }

    /* 强制覆盖菜单项内部所有间距 */
    :deep(.ant-menu-item),
    :deep(.ant-menu-submenu) {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 0 2px !important;
      margin: 0 !important;

      /* 图标样式 */
      .anticon,
      .ant-menu-item-icon,
      > span:first-child {
        margin-right: 1px !important;
        margin-inline-end: 1px !important;
        margin-left: 0 !important;
        margin-inline-start: 0 !important;
        font-size: 14px !important;
      }

      /* 文本样式 */
      > span:last-child,
      .ant-menu-title-content {
        font-size: 12px !important;
        white-space: nowrap !important;
        margin: 0 !important;
        margin-left: 1px !important;
        margin-inline-start: 1px !important;
      }

      /* 直接子元素间距控制 */
      > * + * {
        margin-left: 1px !important;
        margin-inline-start: 1px !important;
      }
    }

    /* 针对具体的CSS类名进行覆盖 */
    :deep([class*="ant-menu"]) {
      .anticon + span,
      .ant-menu-item-icon + .ant-menu-title-content,
      span + span {
        margin-left: 1px !important;
        margin-inline-start: 1px !important;
      }
    }
  }
}

/* 移动端菜单动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
  max-height: 200px;
  overflow: hidden;
}

.slide-down-enter-from,
.slide-down-leave-to {
  max-height: 0;
  opacity: 0;
}

/* 主体内容 */
.app-main {
  flex: 1;
  width: 100vw;
  background: #f5f7fa;
  margin: 0 auto;
  padding: 20px;
  overflow-y: auto;

  /* 隐藏滚动条 */
  &::-webkit-scrollbar {
    display: none;
  }

  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE 11+ */

  @media (max-width: 992px) {
    padding: 15px;
  }

  @media (max-width: 768px) {
    padding: 10px;
  }
}

/* 移动端菜单样式 */
.mobile-menu {
  background: #409EFF;

  .el-menu {
    border-right: none;

    .el-menu-item {
      height: 40px;
      line-height: 40px;
    }
  }
}

/* 背景图片和搜索框容器样式 */
.header-image-container {
  position: relative;
  width: 100%;
  display: inline-block;
}

.header-background-image {
  width: 100%;
  height: auto;
  display: block;
}

/* 搜索框定位样式 */
.search-container {
  position: absolute;
  top: 15%;
  right: 8%;
  width: 300px;
  z-index: 10;

  @media (max-width: 768px) {
    width: 250px;
    right: 5%;
    top: 12%;
  }

  @media (max-width: 480px) {
    width: 200px;
    right: 3%;
    top: 10%;
  }
}

/* 移动端tab样式优化 */
.mobile-tabs {
  :deep(.ant-tabs-tab) {
    font-size: 14px !important;
    padding: 8px 12px !important;
  }

  :deep(.ant-tabs-tab-btn) {
    font-size: 14px !important;
    font-weight: 500 !important;
  }

  @media (max-width: 480px) {
    :deep(.ant-tabs-tab) {
      font-size: 13px !important;
      padding: 6px 8px !important;
    }

    :deep(.ant-tabs-tab-btn) {
      font-size: 13px !important;
    }
  }
}

/* 移动端文章列表项样式优化 */
@media (max-width: 768px) {
  :deep(.ant-list .ant-list-item) {
    padding: 0 !important;
  }
}

/* 平板端样式优化 */
@media (min-width: 769px) and (max-width: 1199px) {
  /* 平板端头部样式 */
  .tablet-header {
    padding: 0 24px;
  }

  .tablet-header .logo {
    font-size: 22px;
  }

  .tablet-header .nav-menu {
    font-size: 16px;
  }

  .tablet-header .right-icons {
    gap: 20px;
  }

  /* 平板端tab样式 */
  .tablet-tabs :deep(.ant-tabs-tab) {
    font-size: 16px !important;
    padding: 10px 16px !important;
  }

  .tablet-tabs :deep(.ant-tabs-tab-btn) {
    font-size: 16px !important;
    font-weight: 500 !important;
  }

  .tablet-tabs :deep(.ant-tabs-content-holder) {
    padding-top: 20px;
  }

  /* 平板端热榜卡片样式 */
  .tablet-hot-card {
    margin-top: 20px;
  }

  .tablet-hot-card :deep(.el-card__header) {
    padding: 16px 20px;
  }

  .tablet-hot-card :deep(.el-card__body) {
    padding: 16px 20px;
  }

  /* 平板端文章列表样式 */
  .tablet-article-list :deep(.ant-list-item) {
    padding: 16px 0 !important;
    border-bottom: 1px solid #f0f0f0;
  }

  .tablet-article-list :deep(.ant-list-item:last-child) {
    border-bottom: none;
  }

  /* 平板端主体内容间距调整 */
  .app-main {
    padding: 18px;
  }
}
</style>

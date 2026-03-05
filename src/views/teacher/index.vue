<!--教师首页-->
<template>
  <!--页眉开始-->
  <div>

    <!--  背景图和搜索框容器_START-->
    <div v-if="!isOpenDialog" class="header-image-container">
      <img
          class="header-background-image"
          src="@/assets/images/student/home_header.png" />
      <!--PC端_搜索框_START-->
      <div v-if="isDesktop" class="search-container">
        <div class="input-wrapper">
          <el-input
              v-model="keyword"
              class="header_topbar_search_input"
              clearable
              placeholder="Please Input"
              :size="computeInputSize"
              @input="autoCompletion"
          >
            <template #append>
              <el-icon style="cursor: pointer" @click="onSearch(keyword)">
                <Search />
              </el-icon>
            </template>
          </el-input>
          <!--自动补全_START-->
          <div class="autoCompletion-container" v-if="showDig">
            <div
                v-for="(item,index) in autoCompletionDataList"
                :key="index"
                class="autoCompletion-list"
                @click="autoCompletionClick(item)"
            >
              <span>{{ item }}</span>
            </div>
          </div>
          <!--自动补全_END-->
        </div>
      </div>
      <!--PC端_搜索框_END-->
      <!--iPad_移动端_搜索框_START-->
      <div  class="search-container">
        <div class="input-wrapper">
          <el-input
              v-model="keyword"
              class="header_topbar_search_input"
              clearable
              placeholder="Please Input"
              :size="computeInputSize"
              @input="autoCompletion"
          >
            <template #append>
              <el-icon style="cursor: pointer">
                <Search />
              </el-icon>
            </template>
          </el-input>
          <!--自动补全_START-->
          <div class="autoCompletion-container" v-if="showDig">
            <div
                v-for="(item,index) in autoCompletionDataList"
                :key="index"
                class="autoCompletion-list"
                @click="autoMobileCompletionClick(item)"
            >
              <span>{{ item }}</span>
            </div>
          </div>
          <!--自动补全_END-->
        </div>
      </div>
      <!--iPad_移动端_搜索框_END-->

    </div>
    <!--背景图和搜索框容器_END-->


  </div>
  <!--页眉结束-->
  <!--正文开始-->
  <div>
    <!--PC端_START-->
    <a-row v-if="isDesktop">
      <!--正文中间列表开始-->
      <a-col :offset="5" :span="11" style="padding-left: 3vw">
        <a-tabs
            v-if="!isShowSearchArticleResult"
            v-model:activeKey="activeKey"
            :style="{ height: '200px' }"
            size="large"
            tab-position="top"
            @tabClick="tabClick"
        >
          <a-tab-pane v-for="(item,index) in tabsValue" :key="item.articleTypeId" :tab="`${item.articleTypeName}`">
            <!--正文文章列表-->
            <a-list
                :data-source="TextList"
                :loading="initLoading"
                class="demo-loadmore-list"
                item-layout="horizontal"
            >
              <template #renderItem="{ item }">
                <a-list-item>
                  <!--width="272"-->
                  <!--style="height: 145px; width: 252px"-->
                  <img
                      :src="item.articleCover"
                      alt="logo"
                      width="272"
                  />
                  <a-skeleton :loading="!!item.loading"  :title="false" active avatar>
                    <a-list-item-meta
                        style="margin-left: 5px"
                        :description="item.articleIntroduction"
                    >
                      <template #title>
                        <h3 style="cursor:pointer;" @click="onClickArticle(item)">{{ item.articleTitle }}</h3>
                      </template>
                    </a-list-item-meta>
                  </a-skeleton>
                </a-list-item>
              </template>
            </a-list>
            <el-pagination
                v-show="total > 0"
                :current-page="queryParams.pageNum"
                :page-size="queryParams.pageSize"
                :total="total"
                layout="total,prev, pager, next, jumper"
                @current-change="handleCurrentChange"
            />
          </a-tab-pane>
        </a-tabs>
        <SearchArticleResult  ref="searchArticleResult"/>
      </a-col>
      <!--正文中间列表结束-->
      <!--正文右侧_热榜开始-->
      <a-col :offset="1" :span="7" style="padding-left: 4vw">
        <el-card class="update-log">
          <template v-slot:header>
            <div class="clearfix">
              <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px"/>
              <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
              <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
            </div>
          </template>
          <div class="body">
            <a-list  size="large">
              <!--<template #renderItem="{ item }">-->
              <a-list-item v-for="(item,index) in hotArticlesInfoList">
                <el-row>
                  <el-col :span="1">
                    <span v-if="index===0" style="color: #ff403a;font-size: 16px">1</span>
                    <span v-else-if="index===1" style="color: #ff9500;font-size: 16px">2</span>
                    <span v-else-if="index===2" style="color: #fc0;font-size: 16px">3</span>
                    <span v-else style="color: #a1a3a6;font-size: 16px">{{ index+1 }}</span>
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
      <!--正文右侧_热榜结束-->
    </a-row>
    <!--PC端_END-->

    <!--iPad端_正文_START-->
    <a-row v-if="isTablet && !isOpenDialog">
      <!--
          :xs="{ span: 24, offset: 0 }"
          :sm="{ span: 24, offset: 0 }"
          :md="{ span: 14, offset: 1 }"
          :lg="{ span: 14, offset: 5 }"
          :xl="{ span: 11, offset: 5 }"
      -->
      <a-col
          :xs="{ span: 24, offset: 0 }"
          :sm="{ span: 24, offset: 0 }"
          :md="{ span: 14, offset: 1 }"
          :lg="{ span: 14, offset: 0 }"
          :xl="{ span: 11, offset: 0 }"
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
          <a-tab-pane
              v-for="(item,index) in tabsValue"
              :key="item.articleTypeId"
              :tab="`${item.articleTypeName}`"
          >

            <!--平板端_正文文章列表_START-->
            <a-list
                v-if="isTablet"
                :data-source="TextList"
                :loading="initLoading"
                class="demo-loadmore-list tablet-list"
                item-layout="horizontal"
            >
              <template #renderItem="{ item }">
                <a-list-item style="height: 160px; padding:0; cursor:pointer" @click="onClickArticle(item)">
                  <img
                      :src="item.articleCover"
                      alt="cover"
                      style="width: 160px; height: 125px; object-fit: cover; border-radius: 6px;"
                  />
                  <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                    <a-list-item-meta style="margin-left: 8px">
                      <template #title>
                        <div
                            style="cursor: pointer; font-size: 16px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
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


            <el-divider style="margin: 8px 0 8px 0" />

            <el-pagination
                v-if="isDesktop || isTablet"
                v-show="total > 0"
                :current-page="queryParams.pageNum"
                :page-size="queryParams.pageSize"
                :total="total"
                layout="total,prev, pager, next, jumper"
                @current-change="handleCurrentChange"
            />
            <el-pagination
                v-if="isMobile"
                v-show="total > 0"
                :current-page="queryParams.pageNum"
                :page-size="queryParams.pageSize"
                :total="total"
                layout="prev, pager, next"
                @current-change="handleCurrentChange"
            />
          </a-tab-pane>
        </a-tabs>
      </a-col>
      <!--正文中间列表结束-->

      <!--正文右侧_热榜开始 (仅平板端显示)
          :xs="{ span: 8, offset: 0 }"
          :sm="{ span: 8, offset: 0 }"
          :md="{ span: 8, offset: 0 }"
      -->
      <a-col
          v-if="isTablet"
          :md="{ span: 8, offset: 0 }"
          :lg="{ span: 8, offset: 2 }"
          :xl="{ span: 8, offset: 1 }"
          style="padding: 0; margin-left: 16px"
      >
        <el-card style="padding: 0 !important;">
          <template v-slot:header>
            <div>
              <img src="@/assets/images/student/icon/hot.png" style="width: 22px;height: 22px" />
              <span style="font-size: 16px;padding-top: 10px">Hot Topic</span>
              <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
            </div>
          </template>
          <div class="body">
            <a-list size="default">
              <a-list-item
                  v-for="(item,index) in hotArticlesInfoList"
                  :key="item.articleId"
                  :style="{ padding:0 }"
              >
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
                          <div
                              style="
                                display: -webkit-box;
                                -webkit-line-clamp: 3;
                                -webkit-box-orient: vertical;
                                overflow: hidden;
                                font-size: clamp(10px, 2vw, 12px);
                              "
                          >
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
    <!--iPad端_正文_END-->

    <!--移动端_正文_START-->
    <a-row v-if="isMobile && !isOpenDialog">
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
          <a-tab-pane
              v-for="(item,index) in tabsValue"
              :key="item.articleTypeId"
              :tab="`${item.articleTypeName}`"
          >

            <!--移动端_正文文章列表_START-->
            <a-list
                v-if="isMobile"
                :data-source="TextList"
                :loading="initLoading"
                class="demo-loadmore-list"
                item-layout="horizontal"
            >
              <template #renderItem="{ item }">
                <a-list-item style="height: 110px"  @click="onClickArticle(item)">
                  <img
                      :src="item.articleCover"
                      alt="logo"
                      style="width: 100px; height: 75px; object-fit: cover; border-radius: 6px;"
                  />
                  <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                    <a-list-item-meta style="margin-left: 12px">
                      <template #title>
                        <div
                            style="cursor:pointer; font-size: 14px; font-weight: 500; line-height: 1.4; color: #333; margin-bottom: 8px;"
                            v-html="isShowSearchArticleResult ? item.highlightArticleTitle : item.articleTitle"
                        ></div>
                      </template>
                      <template #description>
                        <div
                            style="font-size: 10px; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;"
                            v-html="isShowSearchArticleResult ? item.highlightArticleIntroduction : item.articleIntroduction"
                        ></div>
                      </template>
                    </a-list-item-meta>
                  </a-skeleton>
                </a-list-item>
              </template>
            </a-list>
            <!--移动端_正文文章列表_END-->

            <el-divider style="margin: 8px 0 8px 0" />

            <el-pagination
                v-if="isDesktop || isTablet"
                v-show="total > 0"
                :current-page="queryParams.pageNum"
                :page-size="queryParams.pageSize"
                :total="total"
                layout="total,prev, pager, next, jumper"
                @current-change="handleCurrentChange"
            />
            <el-pagination
                v-if="isMobile"
                v-show="total > 0"
                :current-page="queryParams.pageNum"
                :page-size="queryParams.pageSize"
                :total="total"
                layout="prev, pager, next"
                @current-change="handleCurrentChange"
            />
          </a-tab-pane>

          <!-- 移动端专用热榜tab -->
          <a-tab-pane v-if="isMobile" key="hot-topic" tab="Hot Topic">
            <div class="mobile-hot-topic">
              <div style="display: flex; align-items: center; margin-bottom: 16px;">
                <img
                    src="@/assets/images/student/icon/hot.png"
                    style="width: 26px;height: 26px; margin-right: 8px;"
                />
                <span style="font-size: 18px; font-weight: 500;">Hot Topic</span>
                <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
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
                    <div
                        style="cursor: pointer; flex: 1; display: flex; align-items: center;"
                        @click="onArticleTitle(item)"
                    >
                      <img
                          :src="item.articleCover"
                          alt="logo"
                          style="width: 80px; height: 60px; object-fit: cover; margin-right: 12px; border-radius: 4px;"
                      />
                      <div style="flex: 1;">
                        <div
                            style="font-size: 14px; line-height: 1.4; color: #333; font-weight: 500;"
                        >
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
              <img src="@/assets/images/student/icon/hot.png" style="width: 26px;height: 26px" />
              <span style="font-size: 20px;padding-top: 12px">Hot Topic</span>
              <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
            </div>
          </template>
          <div class="body">
            <a-list size="large">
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
                          <img :src="item.articleCover" alt="logo" width="102" />
                        </el-col>
                        <el-col :span="15" style="font-size: 16px;">
                          {{ item.articleTitle }}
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

      <!--正文右侧_热榜开始 (仅平板端显示)-->
      <a-col
          v-if="isTablet"
          :xs="{ span: 8, offset: 0 }"
          :sm="{ span: 8, offset: 0 }"
          :md="{ span: 8, offset: 0 }"
          style="padding: 0; margin-left: 16px"
      >
        <el-card style="padding: 0 !important;">
          <template v-slot:header>
            <div>
              <img src="@/assets/images/student/icon/hot.png" style="width: 22px;height: 22px" />
              <span style="font-size: 16px;padding-top: 10px">Hot Topic</span>
              <span style="float:right;cursor: pointer" @click="onRefresh">
                  <img
                      src="@/assets/images/student/icon/refresh.png"
                      :style="{width: '18px',height: '18px',
                        transition: 'transform 0.8s ease',
                        transform: `rotate(${rotation}deg)`}"
                  />
                  <span style="font-size: 14px; margin-left: 4px">Refresh</span>
                </span>
            </div>
          </template>
          <div class="body">
            <a-list size="default">
              <a-list-item
                  v-for="(item,index) in hotArticlesInfoList"
                  :key="item.articleId"
                  :style="{ padding:0 }"
              >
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
                          <div
                              style="
                                display: -webkit-box;
                                -webkit-line-clamp: 3;
                                -webkit-box-orient: vertical;
                                overflow: hidden;
                                font-size: clamp(10px, 2vw, 12px);
                              "
                          >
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
    <!--移动端_正文_END-->

  </div>
  <!--正文结束-->
</template>

<script setup>
import {useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints({
  mobile: 768,    // < 768px 视为移动端
  tablet: 992,   // 768-992 视为平板
  desktop: 1200   // > 992 视为PC
})

const isMobile = breakpoints.smaller('mobile')    // <768px
const isTablet = breakpoints.between('mobile', 'desktop') // 768-1920px
const isDesktop = breakpoints.greater('desktop')  // >1920px

// 计算属性，根据屏幕尺寸返回不同的 size
const computeInputSize = computed(() => {
  if (isMobile.value) return 'small'
  if (isTablet.value) return 'default'
  if (isDesktop.value) return 'large'
  return 'default' // 默认值
})

import {ref} from 'vue'
import {Search} from '@element-plus/icons-vue'
import useUserStore from '@/store/modules/user'
import {ElMessage, ElMessageBox} from "element-plus";
import {listArticleType} from "../../api/article/articleType.js";
import {getArticleInfo, listArticleInfo, publishList} from "../../api/article/articleInfo.js";
import { useRouter } from 'vue-router'
import useArticleInfoStore from "../../store/modules/articleInfo.js";
import {listHotArticlesInfo, refreshHotArticlesByUser} from "../../api/hotArticles/hotArticles.js";
import SearchArticleResult  from '@/views/student/searchArticleResult.vue';
import {getAssignmentAiQuestions} from "../../api/aiQuestion/AIQuestionController.js";
import useAIQuestionStore from "../../store/modules/aiQuestion.js";
import {getAutoCompletionDataList, searchArticles} from "../../api/es/articleSearchController.js";
import useArticleTypeStore from "../../store/modules/articleInfoType.js";

const rotation = ref(0)
const isOpenDialog = ref(false);
const keyword = ref('')
const router = useRouter()
const articleInfoStore = useArticleInfoStore()
//任务数量
const classTaskNum = ref(0)
const userStore = useUserStore()
const input1 = ref('')
const mode = ref('top');
const activeKey = ref();
const tabsValue = ref([])
const count = 3;
const initLoading = ref(true);
const loading = ref(false);
const data = ref([]);
const list = ref([]);
const total = ref('');
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  articleTypeId: ''
});
const hotArticlesInfoList = ref([]);    // 文章热榜列表
const hotArticlesInfoListParams = ref({
  pageNum: '1',
  pageSize: '5',
});
const searchArticleResult = ref('')
const isShowSearchArticleResult = ref(false)
const AIQuestionQueryReq = ref({
  'id':'',
  'sourceArticleId':''
});
const AIQuestionStore = useAIQuestionStore();
const articleTypeStore = useArticleTypeStore();
const showDig = ref(false)
const autoCompletionDataList = ref([])

// /** 搜索功能 */
// function onSearch(text) {
//   if(!text) {
//     searchArticleResult.value.resetArticle()
//     isShowSearchArticleResult.value = false
//   } else {
//     isShowSearchArticleResult.value = true
//     searchArticleResult.value.getSearchQuestionVOByPage(text)
//   }
// }

/** PC_搜索功能 */
function onSearch() {
  if (keyword.value){
    articleTypeStore.setKeyWord(keyword.value)
    searchArticles(keyword.value).then(res => {
      const resolvedRoute = router.resolve('/teacher/typeJumpView');
      window.open(resolvedRoute.href, '_blank');
    })
  }
}

/** iPad_mobile_搜索功能 */
function onMobileSearch() {
  if (keyword.value) {
    articleTypeStore.setKeyWord(keyword.value)
    searchArticles(keyword.value).then(res => {
      // isShowSearchArticleResult.value = true
      // TextList.value = res
      const resolvedRoute = router.resolve('/teacher/typeJumpView');
      window.open(resolvedRoute.href, '_self');
    })
  }
}
/** 自动补全函数 */
const autoCompletion = () => {
  if (keyword.value === '') {
    showDig.value = false
    return
  }
  getAutoCompletionDataList(keyword.value).then(res => {
    showDig.value = true
    autoCompletionDataList.value = res

  })
}
/** pc_自动补全项点击事件 */
const autoCompletionClick = (item) => {
  keyword.value = item
  showDig.value = false
  onSearch() // 点击建议项后自动搜索
}

/** 触发tabs */
function tabClick(val) {
  queryParams.value.pageNum = 1
  queryParams.value.articleTypeId = val

  // 非移动段热榜Tab
  if (!("hot-topic"===val && isMobile)) {
    getTextListByTypeList(queryParams.value)
  }
};

/** ipad_移动端_自动补全项点击事件 */
const autoMobileCompletionClick = (item) => {
  keyword.value = item
  showDig.value = false
  onMobileSearch() // 点击建议项后自动搜索
}
/** 刷新热榜 */
function onRefresh() {
  // 重置为0度（确保每次点击都从0开始）
  rotation.value = 0

  // 强制重绘技巧
  requestAnimationFrame(() => {
    // 旋转360度
    rotation.value = 360

    // 0.8秒后重置（与transition时间一致）
    setTimeout(() => {
      rotation.value = 0
    }, 800)
  })

  // 刷新获取最新热榜文章信息列表
  refreshHotArticlesByUser().then(res => {
    if (res.code === 200) {
      hotArticlesInfoList.value = res.rows;
    }
    ElMessage.success("The Hot Topic has been refreshed~")
  })

}

/** 页眉下拉菜单 */
function handleCommand(command) {
  switch (command) {
    case "logout":
      logout();
      break;
    default:
      break;
  }
}

/** 退出系统 */
function logout() {
  ElMessageBox.confirm('确定注销并退出系统吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    userStore.logOut().then(() => {
      location.href = '/index';
    })
  }).catch(() => {
  });
}

//文章列表
const TextList = ref([]);

/** 获取文字类型列表 */
function getTextTypeList(req) {
  listArticleType(req).then(res=>{
    if (res.code === 200){
      tabsValue.value = res.rows
      activeKey.value = res.rows[0].articleTypeId
      queryParams.value.articleTypeId = res.rows[0].articleTypeId
      getTextListByTypeList(queryParams.value);
    }
  })
}

/** 通过请求参数,查询文章列表 */
function getTextListByTypeList(req){
  publishList(req).then(res=>{
    if (res.code === 200){
      TextList.value = res.rows
      total.value = res.total
    }
  })
}

/** 当前页码 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  getTextListByTypeList(queryParams.value)
}

/** 跳转具体文章页面 */
function onClickArticle(item){
  getArticleInfo(item.articleId).then(res => {
    if(res.code === 200) {
      articleInfoStore.setArticleInfo(res.data)
      initAIQuestion(item.articleId)
      router.push('/teacher/articleInfo')
    } else {
      ElMessage.error(res.msg)
    }
  })

}

/** 初始化AI题目 */
function initAIQuestion(articleIdValue) {
  AIQuestionQueryReq.value.sourceArticleId = articleIdValue;
  getAssignmentAiQuestions(AIQuestionQueryReq.value).then(res=>{
    if (res.code === 200) {
      AIQuestionStore.setAIQuestion(res.data)
    }else {
      console.error(res.msg)
    }
  })
}
/** 初次获取文章热榜列表 */
function initHotArticles(query) {
  listHotArticlesInfo(query).then(res=>{
    if (res.code === 200 ) {
      hotArticlesInfoList.value = res.rows;
    }
  })
}
/** 点击文章热榜Title事件 */
function onArticleTitle(item) {
  getArticleInfo(item.articleId).then(res=>{
    if (res.code === 200) {
      onClickArticle(res.data)
    }
  })
}
onMounted(()=>{
  initLoading.value = false;
  getTextTypeList(null);
  // queryParams.value.articleTypeId = getTextTypeList(null);
  // getTextListByTypeList(queryParams.value);
  initHotArticles(hotArticlesInfoListParams.value);
})
</script>

<style lang="scss" scoped>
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
bottom: 2%;
left: 43%;
width: 51vw;
z-index: 10;

@media (max-width: 768px) {
width: 51vw;
right: 5%;
bottom: 2%;
}

@media (max-width: 480px) {
width: 51vw;
right: 3%;
bottom: 2%;
}
}

/* 输入框包装器样式 - 为自动补全提供定位上下文 */
.input-wrapper {
position: relative;
width: 100%;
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

// 自动补全
.autoCompletion-container {
position: absolute;
top: 100%;
left: 0;
right: 0;
z-index: 1000;
margin: 1px 0 0 0;
width: 100%;
background: white;
border: 1px solid #dcdfe6;
border-top: none;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
max-height: 200px;
overflow-y: auto;

.autoCompletion-list {
padding: 8px 12px;
border-bottom: 1px solid #f0f0f0;
}

.autoCompletion-list:last-child {
border-bottom: none;
}

.autoCompletion-list span {
font-size: 14px;
font-weight: normal;
color: #666;
}

.autoCompletion-list:hover {
cursor: pointer;
background: #f5f7fa;
}
}
</style>

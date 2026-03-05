<!--教师-文章详情-->
<template>
  <!--PC端_START-->
  <div v-if="isDesktop" class="common-layout">
    <el-container>
      <el-header>
        <div style="padding: 0; position: fixed;width: 100%;background-color: #FFFFFF; z-index: 100">
          <Header style="padding: 0 0 0 20px"/>
          <el-row style="padding: 10px 10px 0 20px; margin: 0; border-top: 1px solid #D3D3D3;">
            <!--MAX下拉框选取-START-->
            <el-col :span="2">
              <span>
                    <el-dropdown
                        :disabled="isShowCancelDictionaryBtn"
                        split-button
                        @command="(command)=>{handleCommand(command)}">
                      {{ dropdownTitle }}
                      <template #dropdown>
                        <el-dropdown-menu>
                          <el-dropdown-item command="Original">Original</el-dropdown-item>
                          <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                            {{ item.label }}
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </span>
            </el-col>
            <!--MAX下拉框选取-END-->

            <!--View as Student-START-->
            <el-col :span="4">
              <el-switch size="large" v-model="isViewAsStu" />
              <span class="view_as">View as student</span>
            </el-col>
            <!--View as Student-END-->

            <!--Assign按钮-START-->
            <!--<el-col :span="18">-->
            <!--  <div style="float: right;">-->
            <!--    <el-button color="#062C80" @click="onAssignBuilder">-->
            <!--      <span class="assign_btn_font">Assign</span>-->
            <!--    </el-button>-->
            <!--  </div>-->
            <!--</el-col>-->
            <!--Assign按钮-END-->
          </el-row>
        </div>
      </el-header>
      <!--文章头部-->
      <!--<div style="margin-top: 50px">-->
      <div >
        <!--<div>-->
        <!--  <TTS ref="ttsRef" @cancelListen="cancelListen" @onListen="onListen"/>-->
        <!--</div>-->

        <!--左:字数选择; 右:Assign按钮-START-->
        <!--<div class="header_droptxt_assign_row">-->
        <!--  <el-row>-->
        <!--    &lt;!&ndash;MAX下拉框选取-START&ndash;&gt;-->
        <!--    <el-col :span="4">-->
        <!--      <span>-->
        <!--            <el-dropdown-->
        <!--                :disabled="isShowCancelDictionaryBtn"-->
        <!--                split-button-->
        <!--                @command="(command)=>{handleCommand(command)}">-->
        <!--              {{ dropdownTitle }}-->
        <!--              <template #dropdown>-->
        <!--                <el-dropdown-menu>-->
        <!--                  <el-dropdown-item command="MAX">MAX</el-dropdown-item>-->
        <!--                  <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">-->
        <!--                    {{ item.label }}-->
        <!--                  </el-dropdown-item>-->
        <!--                </el-dropdown-menu>-->
        <!--              </template>-->
        <!--            </el-dropdown>-->
        <!--          </span>-->
        <!--    </el-col>-->
        <!--    &lt;!&ndash;MAX下拉框选取-END&ndash;&gt;-->

        <!--    &lt;!&ndash;Assign按钮-START&ndash;&gt;-->
        <!--    <el-col :span="20">-->
        <!--      <div style="float: right;">-->
        <!--        <el-button color="#062C80" @click="onAssignBuilder"><span class="assign_btn_font">Assign</span>-->
        <!--        </el-button>-->
        <!--      </div>-->
        <!--    </el-col>-->
        <!--    &lt;!&ndash;Assign按钮-END&ndash;&gt;-->
        <!--  </el-row>-->
        <!--</div>-->
        <!--左:字数选择; 右:Assign按钮-END-->

        <!--文章标题-->
        <el-row>
          <el-col :span="24">
            <a-card :class="article_title_card">
              <el-row justify="center">
                <el-col :span="12">
                  <div class="article_title_type">Action</div>
                  <span class="article_title_title">{{ articleInfo.articleTitle }}</span>
                </el-col>
              </el-row>
              <!--下拉框-->
              <el-row :gutter="0" v-if="isViewAsStu">
                <el-col :span="4"/>
                <el-col :span="14" class="text-center">
                  <!--选择字数翻译-START-->
                  <span>
                    <el-dropdown
                        :disabled="isShowCancelDictionaryBtn"
                        split-button type="primary"
                        @command="(command)=>{handleCommand(command)}">
                      {{ dropdownTitle }}
                      <template #dropdown>
                        <el-dropdown-menu>
                          <el-dropdown-item command="Original">Original</el-dropdown-item>
                          <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                            {{ item.label }}
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </span>
                  <!--选择字数翻译-END-->
              <!--    &lt;!&ndash;&lt;!&ndash;选择单词本概述-START&ndash;&gt;&ndash;&gt;-->
              <!--    &lt;!&ndash;<span style="margin-left: 120px">&ndash;&gt;-->
              <!--    &lt;!&ndash;  &lt;!&ndash;<el-select v-model="dropdownDictionaryTitle" placeholder="Please select a word dictionary" style="width: 240px" @change="((label, value)=>{handleDictionaryCommand(label, value)})">&ndash;&gt;&ndash;&gt;-->
              <!--    &lt;!&ndash;  <el-select v-model="dropdownDictionaryTitle"&ndash;&gt;-->
              <!--    &lt;!&ndash;             :disabled="isShowCancelDictionaryBtn"&ndash;&gt;-->
              <!--    &lt;!&ndash;             clearable&ndash;&gt;-->
              <!--    &lt;!&ndash;             placeholder="Select a word dictionary"&ndash;&gt;-->
              <!--    &lt;!&ndash;             style="width: 195px"&ndash;&gt;-->
              <!--    &lt;!&ndash;             @change="handleDictionaryCommand">&ndash;&gt;-->
              <!--    &lt;!&ndash;        <el-option&ndash;&gt;-->
              <!--    &lt;!&ndash;            v-for="(item,index) in translateDictionaryTypeList"&ndash;&gt;-->
              <!--    &lt;!&ndash;            :key="index"&ndash;&gt;-->
              <!--    &lt;!&ndash;            :label="item.label"&ndash;&gt;-->
              <!--    &lt;!&ndash;            :value="item.value">&ndash;&gt;-->
              <!--    &lt;!&ndash;        </el-option>&ndash;&gt;-->
              <!--    &lt;!&ndash;  </el-select>&ndash;&gt;-->
              <!--    &lt;!&ndash;  <el-button&ndash;&gt;-->
              <!--    &lt;!&ndash;      v-if="isShowCancelDictionaryBtn"&ndash;&gt;-->
              <!--    &lt;!&ndash;      type="danger"&ndash;&gt;-->
              <!--    &lt;!&ndash;      style="width: 135px"&ndash;&gt;-->
              <!--    &lt;!&ndash;      @click="onCancelDictionaryOverViewBtn">&ndash;&gt;-->
              <!--    &lt;!&ndash;    Cancel Overview&ndash;&gt;-->
              <!--    &lt;!&ndash;  </el-button>&ndash;&gt;-->
              <!--    &lt;!&ndash;  <el-button&ndash;&gt;-->
              <!--    &lt;!&ndash;      v-else&ndash;&gt;-->
              <!--    &lt;!&ndash;      :disabled="isDictionaryBtn" type="primary"&ndash;&gt;-->
              <!--    &lt;!&ndash;      style="width: 135px"&ndash;&gt;-->
              <!--    &lt;!&ndash;      @click="onDictionaryOverViewBtn(dictionaryOverViewValue)">&ndash;&gt;-->
              <!--    &lt;!&ndash;    Dictionary Overview&ndash;&gt;-->
              <!--    &lt;!&ndash;  </el-button>&ndash;&gt;-->
              <!--    &lt;!&ndash;</span>&ndash;&gt;-->
              <!--    &lt;!&ndash;&lt;!&ndash;选择单词本概述-END&ndash;&gt;&ndash;&gt;-->

                </el-col>
                <el-col :span="6"/>
              </el-row>
            </a-card>
          </el-col>
        </el-row>

        <!-- Assign Builder-START -->
        <AssignBuilder v-if="!isViewAsStu" ref="assignBuilder"/>
        <!-- Assign Builder-END -->
      </div>
      <el-main >
        <el-row :gutter="25" class="row-bg">
          <!--左边_icon_START-->
          <el-col :span="5" style="padding: 0">
            <!--left_生词翻译icon_START-->
            <div class="css-1ymsqxp">
              <div v-if="isViewAsStu" data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onShowDictionaryStatus">
                  <img v-if="isShowDictionary" class="icon_img"
                       src="@/assets/images/student/icon/dictionary_active.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/dictionary.png"/>
                </button>
              </div>
              <!--left_生词翻译icon_END-->

              <!--left_点赞icon_START-->
              <div data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onLikeArticle">
                  <img v-if="isLikeArticle" class="icon_img" src="@/assets/images/student/icon/like_active.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/like.png"/>
                </button>
              </div>
              <!--left_点赞icon_END-->

              <!--left_收藏icon_START-->
              <div data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onArticleCollect">
                  <img v-if="isArticleCollect" class="icon_img" src="@/assets/images/student/icon/acti_collect.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/tran_collect.png"/>
                </button>
              </div>
              <!--left_收藏icon_END-->

              <!--&lt;!&ndash;left_朗读icon_START&ndash;&gt;-->
              <!--<div data-tracker-format="Article" data-tracker-model="Content">-->
              <!--  <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button" @click="onListen">-->
              <!--    <img v-if="isArticleListen" class="icon_img" src="@/assets/images/student/icon/acti_listen.png"/>-->
              <!--    <img v-else class="icon_img" src="@/assets/images/student/icon/tran_listen.png"/>-->
              <!--  </button>-->
              <!--</div>-->
              <!--&lt;!&ndash;left_朗读icon_END&ndash;&gt;-->

              <!--left_分享_START-->
              <!--<div data-tracker-format="Article" data-tracker-model="Content">-->
              <!--  <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"-->
              <!--          @click="onArticleShare">-->
              <!--    <img class="icon_img" src="@/assets/images/student/icon/share.png"/>-->
              <!--  </button>-->
              <!--  <div v-if="isArticleShare" style="width: 200px">-->
              <!--    <ul>-->
              <!--      <li>-->
              <!--        <div class="ttp-interact-item" role="menuitem" tabindex="-1">-->
              <!--          <img src="src/assets/images/student/icon/link.png" style="width: 25px;"/> 复制链接-->
              <!--        </div>-->
              <!--      </li>-->
              <!--      <li>-->
              <!--        <div class="ttp-interact-wx-wrapper">-->
              <!--          <div aria-label="微信扫码分享" class="ttp-interact-item wx icon-wx" role="menuitem" tabindex="-1">-->
              <!--            <el-row>-->
              <!--              <el-col :span="3">-->
              <!--                <img src="src/assets/images/student/icon/wechat.png" style="width: 25px;"/>-->
              <!--              </el-col>-->
              <!--              <el-col :span="18">-->
              <!--                <a-qrcode :value="qrcodeText" size="60"/>-->
              <!--              </el-col>-->
              <!--            </el-row>-->
              <!--          </div>-->
              <!--        </div>-->
              <!--      </li>-->
              <!--    </ul>-->
              <!--  </div>-->
              <!--</div>-->
              <!--left_分享_END-->
            </div >
          </el-col>
          <!--左边_icon_END-->

          <!--中间文章内容_START-->
          <el-col :span="13">
            <!--字数概述翻译_START-->
            <div v-if="isCutTranslateTextByNum">
              <TranslateSelection @update:translateText="handleSelectedText">
                <div v-html="articleValue"></div>
              </TranslateSelection>
            </div>
            <!--字数概述翻译_END-->
            <!--单词本翻译_START-->
            <!--<div>-->
            <!--  <TranslateSelection  @update:translateText="handleSelectedText">-->
            <!--    <TranslateByDictionary  ref="translateByDictionary">-->
            <!--    </TranslateByDictionary>-->
            <!--  </TranslateSelection>-->
            <!--</div>-->
            <!--单词本翻译_END-->
          </el-col>
          <!--中间文章内容_END-->

          <!--右边生词翻译_START-->
          <el-col v-if="isShowDictionary" :span="6">
            <el-card ref="scrollRow" :style="rowStyle" class="article_right_fix">
              <el-row justify="end">
                <el-icon style="cursor: pointer" @click="dictionaryCloseWindow">
                  <Close/>
                </el-icon>
              </el-row>
              <a-comment>
                <!--单词复制及收藏icon_START-->
                <!--<template  #actions>-->
                <!--  <span key="comment-basic-dislike">-->
                <!--    <a-tooltip title="Dislike">-->
                <!--      <img src="@/assets/images/student/icon/tran_copy.png" style="width: 30px;width: 30px"/>-->
                <!--    </a-tooltip>-->
                <!--  </span>-->
                <!--  <span key="comment-basic-reply-to" @click="onTranCollect">-->
                <!--     <a-tooltip title="Dislike">-->
                <!--      <img v-if="isTranCollect" src="@/assets/images/student/icon/acti_collect.png"-->
                <!--           style="width: 25px;width: 25px"/>-->
                <!--      <img v-else src="@/assets/images/student/icon/tran_collect.png" style="width: 25px;width: 25px"/>-->
                <!--    </a-tooltip>-->
                <!--  </span>-->
                <!--</template>-->
                <!--单词复制及收藏icon_END-->

                <!--<template #author><a>Han Solo</a></template>-->
                <!--翻译文本-->
                <template #content>
                  <span style="border-bottom: 1px solid #C8C9CC;width: 210px;display: inline-block;">
                    {{ translateText }}</span>
                  <el-button class="article_right_btn" size="small" type="primary" @click="onTranslate">查询</el-button>
                  <el-button class="article_right_btn" size="small" @click="onClear">清空</el-button>
                </template>
              </a-comment>
              <el-divider v-if="translateResult" style="margin-top: 0"/>
              <el-scrollbar style="height: 400px;">
                <MyTranslateArticleWord ref="myTranslateArticleWord"/>
              </el-scrollbar>
            </el-card>
          </el-col>
          <!--右边生词翻译_END-->

        </el-row>
        <!--收藏夹收藏弹窗-->
        <el-dialog v-model="isOpenFavorites" append-to-body title="Select Favorites" @close="onCollectClose">
          <a-list
              :data-source="collectList"
              :loading="initLoading"
              class="demo-loadmore-list"
              item-layout="horizontal"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                  <!--收藏夹列表item-->
                  <a-list-item-meta>
                    <!--收藏夹名称-->
                    <template #title>
                      <span>{{ item.collectArticleFileGroupName }}</span>
                    </template>
                    <!--收藏夹icon-->
                    <template #avatar>
                      <img src="@/assets/images/student/icon/collect_file.png" style="width: 25px">
                    </template>
                  </a-list-item-meta>
                  <!--收藏夹收藏label-->
                  <div class="item-right" data-v-090682e2="" data-v-2f646e9c="" @click="onClickLabel(item)">
                    <label class="checkbox-icon byte-checkbox__wrapper">
                      <span class="byte-checkbox__checkbox-inner">
                        <input :checked="item.flag" class="my-collect-checkbox byte-checkbox__original" type="checkbox">
                        <!--<span class="byte-checkbox__checkbox"></span>-->
                      </span>
                    </label>
                  </div>
                </a-skeleton>
              </a-list-item>
            </template>
          </a-list>
          <el-divider style="margin: 4px"/>
          <div class="create_file_icon" @click="onNewFile">
            <PlusOutlined/>
            New Favorites
          </div>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="onCollectSaveDisabled" type="primary" @click="onCollectSave">Save</el-button>
              <el-button @click="onCollectClose">Close</el-button>
            </div>
          </template>
        </el-dialog>

        <!-- 新建收藏夹 -->
        <el-dialog v-model="isOpenNewFile" append-to-body title="Favorites folder information" @close="onNewFileClose">
          <h3>Title</h3>
          <el-input v-model="NewFileTitle" placeholder="Please input title" size="large"></el-input>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="NewFileTitle===''" type="primary" @click="onNewFileSave">Save</el-button>
              <el-button @click="onNewFileClose">Close</el-button>
            </div>
          </template>
        </el-dialog>
      </el-main>
    </el-container>
  </div>
  <!--PC端_END-->

  <!--iPad端_START-->
  <div v-else-if="isTablet" class="common-layout">
    <el-container>
      <el-header>
        <div style="padding: 0; position: fixed;width: 100%;background-color: #FFFFFF; z-index: 100">
          <Header style="padding: 20px 0 0 20px"/>
          <el-row style="padding: 10px 10px 0 20px; margin-top: 13px; border-top: 1px solid #D3D3D3;">
            <!--MAX下拉框选取-START-->
            <el-col :span="4">
              <span>
                    <el-dropdown
                        :disabled="isShowCancelDictionaryBtn"
                        split-button
                        @command="(command)=>{handleCommand(command)}">
                      {{ dropdownTitle }}
                      <template #dropdown>
                        <el-dropdown-menu>
                          <el-dropdown-item command="Original">Original</el-dropdown-item>
                          <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                            {{ item.label }}
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </span>
            </el-col>
            <!--MAX下拉框选取-END-->

            <!--View as Student-START-->
            <el-col :span="8">
              <el-switch size="large" v-model="isViewAsStu" />
              <span class="view_as">View as student</span>
            </el-col>
            <!--View as Student-END-->

          </el-row>
        </div>
      </el-header>
      <!--文章头部-->
      <div>
        <!--文章标题-->
        <el-row>
          <el-col :span="24">
            <a-card :class="article_title_card">
              <el-row justify="center">
                <el-col :span="14">
                  <div class="article_title_type">Action</div>
                  <span class="article_title_title">{{ articleInfo.articleTitle }}</span>
                </el-col>
              </el-row>
              <!--下拉框-->
              <el-row :gutter="0" v-if="isViewAsStu">
                <el-col :span="4"/>
                <el-col :span="14" class="text-center">
                  <!--选择字数翻译-START-->
                  <span>
                    <el-dropdown
                        :disabled="isShowCancelDictionaryBtn"
                        split-button type="primary"
                        @command="(command)=>{handleCommand(command)}">
                      {{ dropdownTitle }}
                      <template #dropdown>
                        <el-dropdown-menu>
                          <el-dropdown-item command="Original">Original</el-dropdown-item>
                          <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                            {{ item.label }}
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </span>
                </el-col>
                <el-col :span="6"/>
              </el-row>
            </a-card>
          </el-col>
        </el-row>

        <!-- Assign Builder-START -->
        <AssignBuilder v-if="!isViewAsStu" ref="assignBuilder"/>
        <!-- Assign Builder-END -->
      </div>
      <el-main >
        <el-row :gutter="2" class="row-bg">
          <!--左边_icon_START-->
          <el-col :span="2" style="padding: 0">
            <!--left_生词翻译icon_START-->
            <div class="css-1ymsqxp">
              <div v-if="isViewAsStu" data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onShowDictionaryStatus">
                  <img v-if="isShowDictionary" class="icon_img"
                       src="@/assets/images/student/icon/dictionary_active.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/dictionary.png"/>
                </button>
              </div>
              <!--left_生词翻译icon_END-->

              <!--left_点赞icon_START-->
              <div data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onLikeArticle">
                  <img v-if="isLikeArticle" class="icon_img" src="@/assets/images/student/icon/like_active.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/like.png"/>
                </button>
              </div>
              <!--left_点赞icon_END-->

              <!--left_收藏icon_START-->
              <div data-tracker-format="Article" data-tracker-model="Content">
                <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"
                        @click="onArticleCollect">
                  <img v-if="isArticleCollect" class="icon_img" src="@/assets/images/student/icon/acti_collect.png"/>
                  <img v-else class="icon_img" src="@/assets/images/student/icon/tran_collect.png"/>
                </button>
              </div>
              <!--left_收藏icon_END-->

              <!--&lt;!&ndash;left_朗读icon_START&ndash;&gt;-->
              <!--<div data-tracker-format="Article" data-tracker-model="Content">-->
              <!--  <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button" @click="onListen">-->
              <!--    <img v-if="isArticleListen" class="icon_img" src="@/assets/images/student/icon/acti_listen.png"/>-->
              <!--    <img v-else class="icon_img" src="@/assets/images/student/icon/tran_listen.png"/>-->
              <!--  </button>-->
              <!--</div>-->
              <!--&lt;!&ndash;left_朗读icon_END&ndash;&gt;-->

              <!--left_分享_START-->
              <!--<div data-tracker-format="Article" data-tracker-model="Content">-->
              <!--  <button aria-expanded="false" aria-label="Share" class="css-tq1y73-Su" type="button"-->
              <!--          @click="onArticleShare">-->
              <!--    <img class="icon_img" src="@/assets/images/student/icon/share.png"/>-->
              <!--  </button>-->
              <!--  <div v-if="isArticleShare" style="width: 200px">-->
              <!--    <ul>-->
              <!--      <li>-->
              <!--        <div class="ttp-interact-item" role="menuitem" tabindex="-1">-->
              <!--          <img src="src/assets/images/student/icon/link.png" style="width: 25px;"/> 复制链接-->
              <!--        </div>-->
              <!--      </li>-->
              <!--      <li>-->
              <!--        <div class="ttp-interact-wx-wrapper">-->
              <!--          <div aria-label="微信扫码分享" class="ttp-interact-item wx icon-wx" role="menuitem" tabindex="-1">-->
              <!--            <el-row>-->
              <!--              <el-col :span="3">-->
              <!--                <img src="src/assets/images/student/icon/wechat.png" style="width: 25px;"/>-->
              <!--              </el-col>-->
              <!--              <el-col :span="18">-->
              <!--                <a-qrcode :value="qrcodeText" size="60"/>-->
              <!--              </el-col>-->
              <!--            </el-row>-->
              <!--          </div>-->
              <!--        </div>-->
              <!--      </li>-->
              <!--    </ul>-->
              <!--  </div>-->
              <!--</div>-->
              <!--left_分享_END-->
            </div >
          </el-col>
          <!--左边_icon_END-->

          <!--中间文章内容_START-->
          <el-col :span="16">
            <!--字数概述翻译_START-->
            <div v-if="isCutTranslateTextByNum">
              <MobileTeaTranslateSelection @update:translateText="handleSelectedText">
                <div v-html="articleValue"></div>
              </MobileTeaTranslateSelection>
            </div>
            <!--字数概述翻译_END-->
            <!--单词本翻译_START-->
            <!--<div>-->
            <!--  <TranslateSelection  @update:translateText="handleSelectedText">-->
            <!--    <TranslateByDictionary  ref="translateByDictionary">-->
            <!--    </TranslateByDictionary>-->
            <!--  </TranslateSelection>-->
            <!--</div>-->
            <!--单词本翻译_END-->
          </el-col>
          <!--中间文章内容_END-->

          <!--右边生词翻译_START-->
          <el-col v-if="isShowDictionary" :span="6">
            <el-card ref="scrollRow" :style="rowStyle" class="article_right_fix">
              <el-row justify="end">
                <el-icon style="cursor: pointer" @click="dictionaryCloseWindow">
                  <Close/>
                </el-icon>
              </el-row>
              <a-comment>
                <!--单词复制及收藏icon_START-->
                <!--<template  #actions>-->
                <!--  <span key="comment-basic-dislike">-->
                <!--    <a-tooltip title="Dislike">-->
                <!--      <img src="@/assets/images/student/icon/tran_copy.png" style="width: 30px;width: 30px"/>-->
                <!--    </a-tooltip>-->
                <!--  </span>-->
                <!--  <span key="comment-basic-reply-to" @click="onTranCollect">-->
                <!--     <a-tooltip title="Dislike">-->
                <!--      <img v-if="isTranCollect" src="@/assets/images/student/icon/acti_collect.png"-->
                <!--           style="width: 25px;width: 25px"/>-->
                <!--      <img v-else src="@/assets/images/student/icon/tran_collect.png" style="width: 25px;width: 25px"/>-->
                <!--    </a-tooltip>-->
                <!--  </span>-->
                <!--</template>-->
                <!--单词复制及收藏icon_END-->

                <!--<template #author><a>Han Solo</a></template>-->
                <!--翻译文本-->
                <template #content>
                  <span style="border-bottom: 1px solid #C8C9CC;width: 210px;display: inline-block;">
                    {{ translateText }}</span>
                  <el-button class="article_right_btn" size="small" type="primary" @click="onTranslate">查询</el-button>
                  <el-button class="article_right_btn" size="small" @click="onClear">清空</el-button>
                </template>
              </a-comment>
              <el-divider v-if="translateResult" style="margin-top: 0"/>
              <el-scrollbar style="height: 400px;">
                <MyTranslateArticleWord ref="myTranslateArticleWord"/>
              </el-scrollbar>
            </el-card>
          </el-col>
          <!--右边生词翻译_END-->

        </el-row>
        <!--收藏夹收藏弹窗-->
        <el-dialog v-model="isOpenFavorites" append-to-body title="Select Favorites" @close="onCollectClose">
          <a-list
              :data-source="collectList"
              :loading="initLoading"
              class="demo-loadmore-list"
              item-layout="horizontal"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                  <!--收藏夹列表item-->
                  <a-list-item-meta>
                    <!--收藏夹名称-->
                    <template #title>
                      <span>{{ item.collectArticleFileGroupName }}</span>
                    </template>
                    <!--收藏夹icon-->
                    <template #avatar>
                      <img src="@/assets/images/student/icon/collect_file.png" style="width: 25px">
                    </template>
                  </a-list-item-meta>
                  <!--收藏夹收藏label-->
                  <div class="item-right" data-v-090682e2="" data-v-2f646e9c="" @click="onClickLabel(item)">
                    <label class="checkbox-icon byte-checkbox__wrapper">
                      <span class="byte-checkbox__checkbox-inner">
                        <input :checked="item.flag" class="my-collect-checkbox byte-checkbox__original" type="checkbox">
                        <!--<span class="byte-checkbox__checkbox"></span>-->
                      </span>
                    </label>
                  </div>
                </a-skeleton>
              </a-list-item>
            </template>
          </a-list>
          <el-divider style="margin: 4px"/>
          <div class="create_file_icon" @click="onNewFile">
            <PlusOutlined/>
            New Favorites
          </div>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="onCollectSaveDisabled" type="primary" @click="onCollectSave">Save</el-button>
              <el-button @click="onCollectClose">Close</el-button>
            </div>
          </template>
        </el-dialog>

        <!-- 新建收藏夹 -->
        <el-dialog v-model="isOpenNewFile" append-to-body title="Favorites folder information" @close="onNewFileClose">
          <h3>Title</h3>
          <el-input v-model="NewFileTitle" placeholder="Please input title" size="large"></el-input>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="NewFileTitle===''" type="primary" @click="onNewFileSave">Save</el-button>
              <el-button @click="onNewFileClose">Close</el-button>
            </div>
          </template>
        </el-dialog>
      </el-main>
    </el-container>
  </div>
  <!--iPad端_END-->

  <!--移动端_START-->
  <div v-else class="common-layout">
    <el-container>
      <el-header>
        <div style="padding: 0; position: fixed;width: 100%;background-color: #FFFFFF; z-index: 100">
          <Header style="padding: 0 0 0 20px"/>
          <el-row style="padding: 10px 10px 0 20px; margin: 0; border-top: 1px solid #D3D3D3;">
            <!--MAX下拉框选取-START-->
            <el-col :span="24">
              <span>
                    <el-dropdown
                        :disabled="isShowCancelDictionaryBtn"
                        split-button
                        @command="(command)=>{handleCommand(command)}">
                      {{ dropdownTitle }}
                      <template #dropdown>
                        <el-dropdown-menu>
                          <el-dropdown-item command="Original">Original</el-dropdown-item>
                          <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                            {{ item.label }}
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </span>
              <!--View as Student-START-->
              <span style="margin-left: 10px">
                <el-switch size="large" v-model="isViewAsStu" />
                <span class="view_as">View as student</span>
              </span>
              <!--View as Student-END-->
            </el-col>
            <!--MAX下拉框选取-END-->

            <!--View as Student-START-->
            <!--<el-col :span="8">-->
            <!--  <el-switch size="large" v-model="isViewAsStu" />-->
            <!--  <span class="view_as">View as student</span>-->
            <!--</el-col>-->
            <!--View as Student-END-->

            <!--Assign按钮-START-->
            <!--<el-col :span="18">-->
            <!--  <div style="float: right;">-->
            <!--    <el-button color="#062C80" @click="onAssignBuilder">-->
            <!--      <span class="assign_btn_font">Assign</span>-->
            <!--    </el-button>-->
            <!--  </div>-->
            <!--</el-col>-->
            <!--Assign按钮-END-->
          </el-row>
        </div>
      </el-header>
      <!--文章头部-->
      <div >
        <!--文章标题-->
        <el-row>
          <el-col :span="24">
            <a-card :class="article_title_card">
              <el-row justify="center">
                <el-col :span="16">
                  <div class="article_title_type">Action</div>
                  <span class="article_title_title">{{ articleInfo.articleTitle }}</span>
                </el-col>
              </el-row>
              <!--下拉框-->
              <el-row :gutter="0" v-if="isViewAsStu">
                <el-col :span="4"/>
                <el-col :span="14" class="text-center">
                  <!--选择字数翻译-START-->
                  <span>
                    <el-dropdown
                        :disabled="isShowCancelDictionaryBtn"
                        split-button type="primary"
                        @command="(command)=>{handleCommand(command)}">
                      {{ dropdownTitle }}
                      <template #dropdown>
                        <el-dropdown-menu>
                          <el-dropdown-item command="Original">Original</el-dropdown-item>
                          <el-dropdown-item v-for="(item,index) in translateTypeList" :key="index" :command="item">
                            {{ item.label }}
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </span>
                </el-col>
                <el-col :span="6"/>
              </el-row>
            </a-card>
          </el-col>
        </el-row>

        <!-- Assign Builder-START -->
        <AssignBuilder v-if="!isViewAsStu" ref="assignBuilder"/>
        <!-- Assign Builder-END -->
      </div>
      <el-main class="mobile-main">
        <el-row :gutter="25" class="row-bg">

          <!--中间文章内容_START-->
          <el-col :span="24">
            <!--字数概述翻译_START-->
            <div v-if="isCutTranslateTextByNum">
              <MobileTeaTranslateSelection v-if="!isViewAsStu" @update:translateText="handleSelectedText">
                <div v-html="articleValue"></div>
              </MobileTeaTranslateSelection>
              <MobileStuTranslateSelection v-if="isViewAsStu" @update:translateText="handleSelectedText">
                <div v-html="articleValue"></div>
              </MobileStuTranslateSelection>
            </div>
          </el-col>
          <!--中间文章内容_END-->
        </el-row>
        <!--收藏夹收藏弹窗-->
        <el-dialog v-model="isOpenFavorites" :width="isDesktop ? '40vw' : (isTablet ? '60vw' : '90vw')" append-to-body title="Select Favorites" @close="onCollectClose">
          <a-list
              :data-source="collectList"
              :loading="initLoading"
              class="demo-loadmore-list"
              item-layout="horizontal"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-skeleton :loading="!!item.loading" :title="false" active avatar>
                  <!--收藏夹列表item-->
                  <a-list-item-meta>
                    <!--收藏夹名称-->
                    <template #title>
                      <span>{{ item.collectArticleFileGroupName }}</span>
                    </template>
                    <!--收藏夹icon-->
                    <template #avatar>
                      <img src="@/assets/images/student/icon/collect_file.png" style="width: 25px">
                    </template>
                  </a-list-item-meta>
                  <!--收藏夹收藏label-->
                  <div class="item-right" data-v-090682e2="" data-v-2f646e9c="" @click="onClickLabel(item)">
                    <label class="checkbox-icon byte-checkbox__wrapper">
                      <span class="byte-checkbox__checkbox-inner">
                        <input :checked="item.flag" class="my-collect-checkbox byte-checkbox__original" type="checkbox">
                        <!--<span class="byte-checkbox__checkbox"></span>-->
                      </span>
                    </label>
                  </div>
                </a-skeleton>
              </a-list-item>
            </template>
          </a-list>
          <el-divider style="margin: 4px"/>
          <div class="create_file_icon" @click="onNewFile">
            <PlusOutlined/>
            New Favorites
          </div>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="onCollectSaveDisabled" type="primary" @click="onCollectSave">Save</el-button>
              <el-button @click="onCollectClose">Close</el-button>
            </div>
          </template>
        </el-dialog>

        <!-- 新建收藏夹 -->
        <el-dialog v-model="isOpenNewFile" :width="isDesktop ? '40vw' : (isTablet ? '60vw' : '90vw')" append-to-body title="Favorites folder information" @close="onNewFileClose">
          <h3>Title</h3>
          <el-input v-model="NewFileTitle" placeholder="Please input title" size="large"></el-input>
          <template #footer>
            <div class="dialog-footer">
              <el-button :disabled="NewFileTitle===''" type="primary" @click="onNewFileSave">Save</el-button>
              <el-button @click="onNewFileClose">Close</el-button>
            </div>
          </template>
        </el-dialog>
      </el-main>
      <!--移动端_footer_START-->
      <el-footer class="mobile-footer">

        <!--教师角色底部显示_START-->
        <el-row v-if="!isViewAsStu">
          <el-col :span="8">
            <div  class="footer-item" @click="onMobileAssignmentBuilderStatus">
              <img v-if="isShowMobileAssignmentBuilder" class="footer-icon" src="@/assets/images/teacher/Assign.png"/>
              <img v-else class="footer-icon" src="@/assets/images/teacher/Assign.png"/>
              <span class="footer-text">Assignment builder</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="footer-item" @click="onLikeArticle">
              <img v-if="isLikeArticle" class="footer-icon" src="@/assets/images/student/icon/like_active.png"/>
              <img v-else class="footer-icon" src="@/assets/images/student/icon/like.png"/>
              <span class="footer-text">点赞</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="footer-item" @click="onArticleCollect">
              <img v-if="isArticleCollect" class="footer-icon" src="@/assets/images/student/icon/acti_collect.png"/>
              <img v-else class="footer-icon" src="@/assets/images/student/icon/tran_collect.png"/>
              <span class="footer-text">收藏</span>
            </div>
          </el-col>
        </el-row>
        <!--教师角色底部显示_END-->
        <!--学生角色底部显示_START-->
        <el-row v-if="isViewAsStu">
          <el-col :span="8">
            <div  class="footer-item" @click="onShowMobileDictionaryStatus">
              <img v-if="isShowMobileDictionary" class="footer-icon" src="@/assets/images/student/icon/dictionary_active.png"/>
              <img v-else class="footer-icon" src="@/assets/images/student/icon/dictionary.png"/>
              <span class="footer-text">词典</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="footer-item" @click="onLikeArticle">
              <img v-if="isLikeArticle" class="footer-icon" src="@/assets/images/student/icon/like_active.png"/>
              <img v-else class="footer-icon" src="@/assets/images/student/icon/like.png"/>
              <span class="footer-text">点赞</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="footer-item" @click="onArticleCollect">
              <img v-if="isArticleCollect" class="footer-icon" src="@/assets/images/student/icon/acti_collect.png"/>
              <img v-else class="footer-icon" src="@/assets/images/student/icon/tran_collect.png"/>
              <span class="footer-text">收藏</span>
            </div>
          </el-col>
        </el-row>
        <!--学生角色底部显示_END-->

      </el-footer>
      <!--移动端_footer_END-->

      <!-- 移动端_学生生词翻译_START -->
      <el-drawer
          v-if="isMobile && isShowDictionary"
          v-model="isShowMobileDictionary"
          :size="600"
          :before-close="mobileDictionaryCloseWindow"
          :direction="'btt'">
        <template #default>
          <a-comment>
            <!--单词复制及收藏icon_START-->
            <!--<template #actions>-->
            <!--  <span v-if="isShowWordCollectIcon" key="comment-basic-reply-to" @click="onTranCollect">-->
            <!--     <a-tooltip title="Collect">-->
            <!--      <img v-if="isTranCollect" src="@/assets/images/student/icon/acti_collect.png"-->
            <!--           style="width: 25px;width: 25px"/>-->
            <!--      <img v-else src="@/assets/images/student/icon/tran_collect.png" style="width: 25px;width: 25px"-->
            <!--           @click="onWordCollect"/>-->
            <!--    </a-tooltip>-->
            <!--  </span>-->
            <!--</template>-->
            <!--单词复制及收藏icon_END-->

            <!--翻译文本-->
            <template #content>
              <el-row>
                <el-col :span="15">
                      <span style="border-bottom: 1px solid #C8C9CC;width: 100%;display: inline-block;">
                        {{ translateText }}
                      </span>
                </el-col>
                <el-col :span="9">
                  <el-button class="article_right_btn" size="small" type="primary" @click="onTranslate">Search
                  </el-button>
                  <el-button class="article_right_btn" size="small" @click="onClear">Clear</el-button>
                </el-col>
              </el-row>

            </template>
          </a-comment>
          <el-divider v-if="translateResult" style="margin-top: 0"/>
          <el-scrollbar style="height: 92%">
            <MyTranslateArticleWord ref="myTranslateArticleWord"/>
          </el-scrollbar>
        </template>
      </el-drawer>
      <!-- 移动端_学生生词翻译_END -->

    </el-container>
  </div>
  <!--移动端_END-->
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

import {getArchaeologyByOne} from "@/api/smithsonianmag/archaeology";
import {ref, watch, defineExpose} from "vue";
import useUserStore from '@/store/modules/user';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import {useRoute} from 'vue-router'
import {storeToRefs} from "pinia";
import useArticleInfoStore from "@/store/modules/articleInfo.js";
import {ElMessage, ElMessageBox} from "element-plus";
import TranslateSelection from '@/components/TranslateSelection.vue';
import MobileTeaTranslateSelection from '@/components/MobileTeaTranslateSelection.vue';
import MobileStuTranslateSelection from '@/components/MobileStuTranslateSelection.vue';
// import TranslateByDictionary from '@/components/TranslateByDictionary.vue';
import TTS from '@/components/TTS.vue';
import Header from "@/views/teacher/articleInfo/Header.vue";
import PlusOutlined from '@ant-design/icons-vue/lib/icons/PlusOutlined';
import {getCollectArticleFileGroup} from '@/api/collect/collectArticle/collectArticleGroupController';
import {listTranslateArticle} from "../../../api/article/translateArticle.js";
import {addCollectArticleFileGroup} from "../../../api/collect/collectArticle/collectArticleGroupController.js";
import {
  addCollectArticle,
  getArticleFileGroupListByArticleIdUsingGet, removeCollectGroupByCollectArticleId
} from "../../../api/collect/collectArticle/collectArticleController.js";
import {wordTranslate} from "../../../api/wordTranslate/wordTranslate.js";
import MyTranslateArticleWord from './MyTranslateArticleWord.vue';
import {Close} from '@element-plus/icons-vue';
import AssignBuilder from './assignBuilder/index.vue';
import router from "@/router/index.js";
import useAIQuestionStore from "../../../store/modules/aiQuestion.js";
import {getAssignmentAiQuestions} from "../../../api/aiQuestion/AIQuestionController.js";

const isShowMobileDictionary = ref(false)
const isShowMobileAssignmentBuilder = ref(true)
const article_title_card = ref('article_title_card_tea')
const assignBuilder = ref();
const initialTop = '0vh';
const fixedTop = '20vh';
const fixAtPosition = 0.2; // 20% of the viewport height
const rowStyle = ref({
  position: 'absolute',
  top: initialTop,
  width: '25vw'
});

const handleScroll = () => {
  const scrollPosition = window.scrollY || window.pageYOffset;
  const triggerPosition = fixAtPosition * window.innerHeight;

  if (scrollPosition >= triggerPosition) {
    rowStyle.value.top = fixedTop;
    rowStyle.value.position = 'fixed';
  } else {
    rowStyle.value.top = initialTop;
    rowStyle.value.position = 'absolute';
  }
};


const myTranslateArticleWord = ref()
const translateTypeList = ref([
  {label: '1300', value: '4'},
  {label: '1100', value: '3'},
  {label: '900', value: '2'},
  {label: '600', value: '1'}
])
const translateDictionaryTypeList = ref([
  {label: 'TOEFL', value: '1'},
  // {label: 'Collect Dictionary', value: '2'},
]);                                           // 单词本选项
const userStore = useUserStore();
const route = useRoute();
const articleInfoStore = useArticleInfoStore();
const {articleInfo} = storeToRefs(articleInfoStore);
dayjs.extend(relativeTime);
const action = ref();
const qrcodeText = ref();                     // 分享二维码内容
const isArticleCollect = ref(false);    // 文章收藏状态
const isLikeArticle = ref(false);       // 文章喜欢状态
const isArticleListen = ref(false);     // 文章朗诵状态
const isArticleShare = ref(false);      // 文章分享状态
const isTranListen = ref(false);        // 单词朗诵状态
const isTranCollect = ref(false);       // 单词收藏状态
const snexplores = ref("");             // 新闻数据
const articleValue = ref({});           // 新闻数据
const ttsRef = ref(null)
const translateResult = ref()
const NewFileTitle = ref('')           // 新建收藏夹名称
const isOpenFavorites = ref(false)     // 是否打开收藏夹弹窗
const isOpenNewFile = ref(false)       // 是否打开新建文件夹弹窗
const initLoading = ref(true);
const loading = ref(false);
const collectList = ref([]);            // 收藏夹组列表
const collectArticleFileGroupParam = ref({
  'collectArticleFileGroupId': '',
  'collectArticleFileGroupName': '',
});
const collectedList = ref([]);             // 被选中的收藏列表
const onCollectSaveDisabled = ref(true);   // 收藏Save显隐按纽
const translateText = ref('');             // 翻译文本
const overViewValue = ref();
const dropdownTitle = ref('Original');          // 下拉框Title
const dropdownDictionaryTitle = ref('');   // 下拉框单词本Title
const dictionaryOverViewValue = ref('');   // 要概述的词典
const isDictionaryBtn = ref(true);        // 是否隐藏词典概述按钮
const isShowCancelDictionaryBtn = ref(false);// 是否显示取消词典概述按钮
// const isShowDictionary = ref(true);       // 是否显示字典翻译
const isShowDictionary = ref(false);       // 是否显示字典翻译
const translateByDictionary = ref();            // 定义单词本翻译文本组件方法
const isCutTranslateTextByNum = ref(true);// 是否切换到字数翻译
const isShowAssignBuilder = ref(true);
const isViewAsStu = ref(false);           // 是否学生视角显示
const isShowWordCollectIcon = ref(false)

watch(isViewAsStu, (newValue, oldValue) => {
  if (newValue) {
    isShowDictionary.value = true;
    article_title_card.value = 'article_title_card_stu';
  } else {
    isShowDictionary.value = false;
    article_title_card.value = 'article_title_card_tea';
  }
})


/** 移动端_学生字典翻译窗口关闭 */
function mobileDictionaryCloseWindow() {
  isShowMobileDictionary.value = false;
}

/** 移动端_学生翻译icon显隐状态 */
function onShowMobileDictionaryStatus() {
  isShowMobileDictionary.value = !isShowMobileDictionary.value;
}

/** 查询收藏夹组 */
function selectCollectArticleFileGroup(param) {
  getCollectArticleFileGroup(param).then(res => {
    if (res.code === 200) {
      collectList.value = res.data
    }
  })
}

/** 翻译icon显隐状态 */
function onShowDictionaryStatus() {
  isShowDictionary.value = !isShowDictionary.value;
  onClear();
}

/** 字典窗口关闭 */
function dictionaryCloseWindow() {
  isShowDictionary.value = false;
  onClear();
}

/** 收藏夹icon显隐状态 */
function initCollectIconStatus() {
  // console.log('initCollectIconStatus', collectList.value)
  isArticleCollect.value = collectList.value.some(item => item.flag === true);
}

/** 首次获取收藏夹组 */
function initCollectArticleFileGroup(id) {
  getArticleFileGroupListByArticleIdUsingGet(id).then(res => {
    if (res.code === 200) {
      // console.log('首次获取收藏夹组',res.data)
      initLoading.value = false;
      collectList.value = res.data;
      initCollectIconStatus();
    }
  })
}

/** 通过收藏文章ID，取消所有的收藏组 */
function deleteCollectGroupByCollectArticleId(articleId) {
  removeCollectGroupByCollectArticleId(articleId).then(res => {
    if (res.code === 200) {
      ElMessage.success('Successfully uncollect!')
      initCollectArticleFileGroup(articleInfo.value.articleId)
    } else {
      ElMessage.error('Uncollect on failure!')
    }
  })
}

/**
 * 点击具体收藏文件夹事件
 * @param item 收藏到具体收藏夹的信息
 */
function onClickLabel(item) {
  const foundItem = collectList.value.find(obj => obj.collectArticleFileGroupId === item.collectArticleFileGroupId);
  if (foundItem) {
    foundItem.flag = !foundItem.flag;
  }
}

/** 监听collectList数组里的flag值变化 */
watch(collectList, (newValue, oldValue) => {
  // 遍历 list 中的每个对象，检查是否有 flag 不是 false
  const hasNonFalseFlag = newValue.some(item => item.flag === true);
  // 更新 onCollectSaveDisabled 的值
  onCollectSaveDisabled.value = !hasNonFalseFlag;
}, {deep: true});

/** 新建收藏文件夹事件 */
function onNewFile() {
  isOpenFavorites.value = false;
  isOpenNewFile.value = true;
}

/** 收藏文章保存事件 */
function onCollectSave() {
  let collectGroudIds = collectList.value
      .filter(item => item.flag === true)
      .map(item => item.collectArticleFileGroupId);
  let collectArticleAddReq = {
    articleId: articleInfo.value.articleId,
    collectArticleFileGroupIds: collectGroudIds
  }
  addCollectArticle(collectArticleAddReq).then(res => {
    if (res.code === 200) {
      ElMessage.success(res.msg);
      isOpenFavorites.value = false;
      initCollectArticleFileGroup(articleInfo.value.articleId)
    }
  })
}

/** 收藏文章关闭事件 */
function onCollectClose() {
  isOpenFavorites.value = false;
}

/** 新建收藏文件夹保存事件 */
function onNewFileSave() {
  let req = {
    collectArticleFileGroupName: NewFileTitle.value
  }
  addCollectArticleFileGroup(req).then(res => {
    if (res.code === 200) {
      ElMessage.success('New favorites is created successfully.');
      initCollectArticleFileGroup(articleInfo.value.articleId)
      onNewFileClose();
    } else {
      ElMessage.error(res.msg);
    }
  })

}

/** 新建收藏文件夹关闭事件 */
function onNewFileClose() {
  isOpenFavorites.value = true;
  isOpenNewFile.value = false;
  NewFileTitle.value = '';
}

/** 收藏处理事件 */
function onArticleCollect() {
  if (!isArticleCollect.value) {
    // 收藏
    isOpenFavorites.value = true;
  } else {
    // 取消收藏
    deleteCollectGroupByCollectArticleId(articleInfo.value.articleId)
  }
}

/** 移动端AssignmentBuilder事件 */
function onMobileAssignmentBuilderStatus() {
  assignBuilder.value.onHandleClickAssignmentBuilderTitle()
}

// const synth = window.speechSynthesis;
// const msg = new SpeechSynthesisUtterance();
// msg.lang = "en-US"
// msg.rate = 1;        // 语速：1
// msg.volume = 100;      // 声音音量：1
// msg.pitch = 1;       // 音高：1
/** 语音开始 */
// function handleSpeak(text) {
//   const cleanText = text.replace(/<[^>]+>/g, ''); // 过滤掉所有 HTML 标签
//   msg.text = cleanText; // 文字内容: 小朋友，你是否有很多问号
//   msg.lang = "en-US";  // 使用的语言:中文->zh-CN
//   msg.volume = 100;      // 声音音量：1
//   msg.rate = 1;        // 语速：1
//   msg.pitch = 1;       // 音高：1
//   synth.speak(msg);    // 播放
// }

/** 高亮文本 */
function highlightAndSpeak(text) {
  synth.cancel();
  const cleanText = text.replace(/<[^>]+>/g, ''); // 过滤掉所有 HTML 标签
  const words = cleanText.split(' ');
  let highlightedHtml = '';
  words.forEach(word => {
    highlightedHtml += `<span>${word}</span> `;
  });
  msg.text = cleanText; // 更新 msg.text 以便朗读纯文本
  synth.speak(msg); // 先朗读纯文本
  articleValue.value = text;
}

/** 朗读处理事件 */
// function onListen() {
//   isArticleListen.value = !isArticleListen.value;
//   if (isArticleListen.value) {
//     ttsRef.value.isShow = true;
//     highlightAndSpeak(articleValue.value)
//   } else {
//     ttsRef.value.isShow = false;
//     ttsRef.value.cancel();
//   }
// }

/** 点赞处理事件 */
function onLikeArticle() {
  isLikeArticle.value = !isLikeArticle.value;
  if (isLikeArticle.value) {

  } else {

  }
}


// msg.onerror = (event) => {
//   // 这里可以添加出错时的处理逻辑
//   ElMessage.error('朗读异常，请换其他文章!')
//   // console.log(event.error);
// };

// function cancelListen() {
//   isArticleListen.value = false;
//   ttsRef.value.cancel();
// }

/** 分享处理事件*/
function onArticleShare() {
  isArticleShare.value = !isArticleShare.value;
}

/** 单词朗读 */
function onTranListen() {
  isTranListen.value = !isTranListen.value;
}

/** 单词收藏 */
function onTranCollect() {
  isTranCollect.value = !isTranCollect.value;
}

/** 翻译 */
const handleSelectedText = (text) => {
  if (isViewAsStu) {
    isShowDictionary.value = true
    isShowMobileDictionary.value = true
  }
  translateText.value = text;
};


/** 查询Snexplore信息 */
function getSnexplores(req) {
  getArchaeologyByOne(req).then(res => {
    snexplores.value = res.data.content
    articleValue.value = res.data
  })
}


/** 概述请求 */
function getOverView(id, gptId) {
  let req = {
    articleId: id,
    gptId: gptId
  }
  listTranslateArticle(req).then(res => {
    if (res.code === 200 && res.rows.length > 0) {
      // 移动端
      if (isMobile) {
        articleValue.value = res.rows[0].translateContent
            .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
            .replace(/<figcaption class="caption">/gi,
                '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
            .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:14px; line-height:1.5; color:#333; margin-bottom:1em;">');
      } else if(isTablet){
        // Ipad端
        articleValue.value = res.rows[0].translateContent
            .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
            .replace(/<figcaption class="caption">/gi,
                '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
            .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
      } else {
        // PC端
        articleValue.value = res.rows[0].translateContent
            .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
            .replace(/<figcaption class="caption">/gi,
                '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
            .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
      }
    } else {
      ElMessage.warning('该文章未有概述信息!请联系管理员，添加概述信息')
      initArticle();
    }
  })
}

const handleCommand = (command) => {
  onClear()
  dropdownTitle.value = command.label
  switch (command) {
    case "Original": {
      dropdownTitle.value = 'Original'
      initArticle();
      break;
    }
    default: {
      console.log(articleInfo.value.articleId, command.value)
      getOverView(articleInfo.value.articleId, command.value)
      break;
    }
  }
}

// 选择单词本
const handleDictionaryCommand = (val) => {
  // var obj={}
  // obj= translateDictionaryTypeList.value.find(function(i){
  //   return i.value ===val
  // });
  // //在change中获取到整条对象数据
  // console.log(obj);
  // console.log(obj.label);
  if (!val) {
    isDictionaryBtn.value = true;          // disable "Dictionary Overview"按钮
  } else {
    isDictionaryBtn.value = false;          // 显示"Dictionary Overview"按钮
    dictionaryOverViewValue.value = val;
  }
}

// 点击单词本概述事件
function onDictionaryOverViewBtn(value) {
  isCutTranslateTextByNum.value = false;
  isShowCancelDictionaryBtn.value = true; // 显示"Cancel Overview"按钮
  translateByDictionary.value.fetchData(articleValue.value, value);
}

// 点击取消单词本概述事件
function onCancelDictionaryOverViewBtn() {
  dropdownDictionaryTitle.value = '';         // 单词本选项重置
  isShowCancelDictionaryBtn.value = false;    // 取消显示"取消概述"按钮
  isCutTranslateTextByNum.value = true;       // 切换到字数概述窗口
}

/** 翻译 */
async function onTranslate() {
  if (translateText.value == null || translateText.value === '') {
    ElMessage.warning('请输入需要翻译的内容!')
  } else {
    const text = translateText.value.trim();

    // 判断是否为单词（通过正则判断是否只包含字母、可能带有撇号或连字符等）
    const isSingleWord = /^[a-zA-Z]+(?:['-]?[a-zA-Z]+)*$/.test(text);
    // 翻译
    await myTranslateArticleWord.value.getTranslateArray(text)

    if (isSingleWord) {
      // 是单词
      isShowWordCollectIcon.value = true;
    } else {
      // 短语或句子
      isShowWordCollectIcon.value = false;
    }
  }
}

/** 清空 */
function onClear() {
  translateText.value = ""
  translateResult.value = ''
  if (isShowDictionary.value) {
    myTranslateArticleWord.value.clearTranslate()
  }
}


function initArticle() {
  dropdownTitle.value = 'Original'
  articleValue.value = articleInfo.value.articleContent.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
  articleValue.value = articleInfo.value.articleContent
      .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
      .replace(/<figcaption class="caption">/gi,
          '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
      .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
      // .replace(/<figcaption class="caption">/gi,
      //     '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
      // .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);

  initArticle();
  initCollectArticleFileGroup(articleInfo.value.articleId);
  // getOverView(articleInfo.value.articleId);
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
<style lang="scss" scoped>
@media (max-width: 768px) {
  .layout-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .mobile-main {
    flex: 1;
    overflow-y: auto;
    //padding-bottom: 60px; // 为底部栏留出空间
    margin-bottom: 40px; // 为底部栏留出空间
  }

  // 移动端固定底部样式
  .mobile-footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 60px;
    background-color: #ffffff;
    border-top: 1px solid #e4e7ed;
    box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
    z-index: 100;
    padding: 0;
  }

  // 底部栏项目样式
  .footer-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 60px;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
      background-color: #f5f7fa;
    }
  }

  // 底部栏图标样式
  .footer-icon {
    width: 24px;
    height: 24px;
    margin-bottom: 4px;
  }

  // 底部栏文字样式
  .footer-text {
    font-size: 12px;
    color: #606266;
    line-height: 1;
  }
}

:deep(.el-header) {
  padding: 0 !important;
}

.header_droptxt_assign_row {
  padding: 2px 5px 2px 5px;
}

// Assign按钮的font
.assign_btn_font {
  font-size: 16px;
}

p {
  margin-bottom: 1em; /* Space between paragraphs */
}

:deep(.ant-comment-inner) {
  padding: 0px;
}

.my-collect-checkbox {
  cursor: pointer;
}

.el-row {
  margin-bottom: 20px;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

.el-menu--horizontal.el-menu {
  border-bottom: 0px
}

.el-menu--horizontal > .el-menu-item.is-active {
  border-bottom: 0px;
}

.el-menu--horizontal > .el-sub-menu .el-sub-menu__title {
  height: 100%;
  border-bottom: 0px;
}

.demo-tabs > .el-tabs__content {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}

.demo-tabs > .el-tabs__content {
  padding: 0px;
  /*color: #6b778c; */
  font-size: 0px;
  font-weight: 0;
}

// 页眉_顶部栏_右侧_用户头像
.avatar-container {
  //margin-right: 40px;

  .avatar-wrapper {
    margin-top: 5px;
    position: relative;

    .user-avatar {
      cursor: pointer;
      width: 40px;
      height: 40px;
      border-radius: 10px;
    }

    i {
      cursor: pointer;
      position: absolute;
      right: -20px;
      top: 25px;
      font-size: 12px;
    }
  }
}

// 页眉_顶部栏_右侧_用户头像_下拉菜单
.right-menu-item {
  display: inline-block;
  padding: 0 8px;
  height: 100%;
  font-size: 18px;
  color: #5a5e66;
  vertical-align: text-bottom;

  &.hover-effect {
    cursor: pointer;
    transition: background 0.3s;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }
}

//文章标题
.article_title_card_tea {
  background-color: #bfd6fa;
  width: 100vw;
  padding: 0px;
  margin: 0px;
}
.article_title_card_stu {
  background-color: #FEEAF9;
  width: 100vw;
  padding: 0px;
  margin: 0px;
}

//文章标题——类别
.article_title_type {
  font-size: 12px;
  font-weight: bold;
  color: #005587
}

//文章标题——标题
.article_title_title {
  width: 75vw;
  text-align: center;
  font-size: 45px;
  font-weight: bold;

  @media (max-width: 992px) {
    width: 75vw;
    font-size: 22px;
  }

  @media (max-width: 768px) {
    width: 75vw;
    font-size: 18px;
  }
}

//文字标题——下拉框
.example-showcase .el-dropdown + .el-dropdown {
  margin-left: 15px;
}

.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: #0B1386;
  display: flex;
  align-items: center;
}

//文章标题——图片底部描述
.article_title_desc {
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: rgb(119, 118, 122);
  padding-top: 1.2rem;
}

//文章正文
.el-row {
  margin-bottom: 20px;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

//文章正文左侧
.css-19qm68o {
  position: fixed;
  top: 45vh;
  left: 0;
}

.css-1ymsqxp {
  -webkit-font-smoothing: antialiased;
  text-rendering: auto;
  --angelou-global-nav-height-1: 64px;
  --angelou-global-layout-bottom-offset-2: 0;
  --ck-border-radius: 4px;
  font-family: Circular, Helvetica, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.375rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  position: fixed;
  //top: 46px;
  top: 45vh;
  left: 0;
  width: 64px;
  z-index: 10;

  .icon_img {
    height: 35px;
    margin: 5px 0 5px 0;
    @media (max-width: 992px) {

    }

    @media (max-width: 768px) {
      height: 20px;
    }
  }
}

.css-tq1y73-Su {
  cursor: pointer;
}


ul {
  list-style-type: none;
  border: 0.5px solid #EFEFEF;
}

.ttp-interact-item {

  position: relative;
  //padding-left: 52px;
  font-size: 14px;
  font-weight: 400;
  line-height: 40px;
  color: #222;
  cursor: pointer;
  outline: none;
}

//文章正文右侧
.article_right_fix {
  //position: fixed;
  //top: 25vh;
  //right: 0;
  //width: 25vw;

  overflow-y: auto;
  max-height: 100vh;
}

//文章正文右侧翻译按钮
.article_right_btn {
  float: right;
}

// 创建新的收藏夹
.create_file_icon {
  cursor: pointer;
  color: #3A90FF;
}

@media (max-width: 480px) {
  :deep(.el-main) {
    padding: 0 !important;
  }
  :deep(.el-drawer__body) {
    padding: 0 4px 0 4px !important;
  }
}
</style>

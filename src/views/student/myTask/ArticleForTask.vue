<!--【学生】文章预览-->
<template>
  <div>
    <!--PC端_作业任务预览_START-->
    <el-dialog v-if="isDesktop" v-model="isOpenDialog" :title="dialogTitle" style="height: 93vh" width="95vw" @close="onCancel">
      <el-row>
        <span class="span_title_col"><span class="span_title_text">文章难度：</span>
          <!--选择字数翻译-START-->
          <span>
            <el-dropdown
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
        </span>
      </el-row>
      <el-divider style="margin: 6px 0 6px 0"/>
      <el-row :gutter="25" style="height: 100%;">

        <el-col :span="10">
          <TranslateSelection @update:translateText="handleSelectedText">
            <div class="article-content" v-html="articleValue"></div>
          </TranslateSelection>
        </el-col>
        <el-col :span="7">
          <div class="article-content">
            <el-row>
              <el-card ref="scrollRow" :style="rowStyle" class="article_right_fix">
                <el-row>
                  <span style="color: #C03639">词典[鼠标长按左键在文章中右划选中]</span>
                </el-row>
                <a-comment>
                  <!--单词复制及收藏icon_START-->
                  <template #actions>
                  </template>
                  <!--单词复制及收藏icon_END-->
                  <!--翻译文本-->
                  <template #content>
                    <!--<span style="border-bottom: 1px solid #C8C9CC;width: 210px;display: inline-block;">-->
                    <!--  {{ translateText }}</span>-->
                    <el-input v-model="translateText" :autosize="true" type="textarea"/>
                    <el-row style="margin-top: 5px">
                      <el-col :span="24">
                        <el-button class="article_right_btn" size="small" type="primary" @click="onTranslate">Search
                        </el-button>
                        <el-button class="article_right_btn" size="small" @click="onClear">Clear</el-button>
                      </el-col>
                    </el-row>
                  </template>
                </a-comment>
                <el-divider v-if="translateResult" style="margin-top: 0"/>
                <el-scrollbar style="height: 57vh;">
                  <MyTranslateArticleWord ref="myTranslateArticleWord"/>
                </el-scrollbar>
              </el-card>
            </el-row>
          </div>
        </el-col>

        <el-col :span="7">
          <el-tabs v-model="activeTabName" class="demo-tabs">
            <el-tab-pane label="HomeWork" name="homeWork">
              <div class="homework-content">

                <el-row>
                  <el-col :span="24">
                    <div
                        v-for="(question, questionIndex) in questionListForm"
                        :key="questionIndex"
                        class="question-wrapper"
                    >
                      <div
                        class="question-card"
                        :data-question-index="questionIndex"
                      >
                        <!--题目内容_START-->
                        <div>
                          <!--题目_START-->
                          <div class="form-item">
                            <el-row>
                              <el-col style="font-weight: bold" :span="24">
                                <span>{{questionIndex+1}}. </span>
                                <span v-html="question.questionStem">
                                </span></el-col>
                            </el-row>
                          </div>
                          <!--题目_END-->

                          <!--选项_START-->
                          <div class="form-item">
                            <div class="preview-options">
                              <div
                                  v-for="(option, optionIndex) in question.options"
                                  :key="optionIndex"
                                  class="preview-option"
                                  :class="{
                                    'preview-correct-answer': (question.answer === option),
                                    'preview-correct-error-answer': (queryForm.taskStatus===2 && question.stuAnswer === option && question.answer !== option)
                                  } "
                              >
                                <el-radio-group v-model="question.stuAnswer">
                                  <el-radio :label="option" style=" display: flex;
                                      align-items: center;
                                      white-space: normal;
                                      word-break: break-word;">
                                    <span class="option-label">{{ String.fromCharCode(65 + optionIndex) }}.</span>
                                    <span v-html="option"></span>
                                  </el-radio>
                                </el-radio-group>
                                <span v-if="queryForm.taskStatus===2">
                                  <span v-if="question.stuAnswer && question.answer === option" class="correct-mark-right">✓</span>
                                  <span v-if="question.stuAnswer === option && question.answer !== option" class="correct-mark-error">x</span>
                                </span>
                              </div>
                            </div>
                          </div>
                          <!--选项_END-->

                          <!--解析_START-->
                          <div class="form-item" v-if="question.explanation">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Explanation:</strong></div>
                                <div v-html="question.explanation"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--解析_END-->

                          <!--意图_START-->
                          <div class="form-item" v-if="question.comments">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Intention:</strong></div>
                                <div v-html="question.comments"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--意图_END-->

                        </div>
                        <!--题目内容_END-->
                      </div>
                    </div>
                  </el-col>
                </el-row>



<!--
                <el-row v-for="(item1, index1) in questionListForm" :key="index1" class="ai_area_card">
                  <el-col :span="24">
                    <el-row>
                      <span class="question_title">{{ item1.questionStem }}</span>
                    </el-row>
                    <el-radio-group :disabled="isOvertime || queryForm.taskStatus===1 || queryForm.taskStatus===2"  v-model="selectedAnswers[index1]" @change="updateSelectedOption(index1)">
                      <el-radio v-for="(item2, index2) in item1.options" :label="item2" :value="index2">
                        <el-row><span class="question_txt">{{ item2 }}</span></el-row>
                      </el-radio>
                    </el-radio-group>
                    <div class="answer_analysis"
                        v-if="queryForm.taskStatus===1 || queryForm.taskStatus===2">
                      <el-divider class="answer_driver"/>
                      <el-row><span class="answer_analysis_title">Answer：</span></el-row>
                      <el-row><span class="answer_analysis_value">{{item1.answer}}</span></el-row>
                      <el-divider class="answer_driver"/>
                      <el-row><span class="answer_analysis_title">Explanation：</span></el-row>
                      <el-row><span class="answer_analysis_value">{{item1.explanation}}</span></el-row>
                      <el-divider class="answer_driver"/>
                      <el-row><span class="answer_analysis_title">Intention：</span></el-row>
                      <el-row><span class="answer_analysis_value">{{item1.comments}}</span></el-row>
                      <el-divider class="answer_driver"/>
                    </div>
                  </el-col>
                </el-row>
-->








                <!-- 保存-END -->
                <el-row style="margin-top: 10px; display: flex; flex-direction: column;">
                  <el-button v-if="queryForm.taskStatus===1 || queryForm.taskStatus===2" disabled
                             style="width: 100px" type="primary">已提交
                  </el-button>
                  <el-button :disabled="isOvertime" v-else style="width: 100px" type="primary" @click="onSubmit">提交</el-button>
                </el-row>
                <!-- 保存-END -->
              </div>
            </el-tab-pane>
            <el-tab-pane label="Score" name="score">
              <!-- 作业成绩-START -->
              <el-row class="margin_row">
                <span class="title_text">作业成绩：</span>
                <span class="score_title_tag">
                    <el-tag v-if="queryForm.taskStatus===2" type="danger">已批阅</el-tag>
                    <el-tag v-else-if="queryForm.taskStatus===1" type="warning">未批阅</el-tag>
                    <el-tag v-else type="info">未完成</el-tag>
                  </span>
              </el-row>
              <el-row class="margin_row" style="display: flex; align-items: center;">
                <el-input v-model="form.taskScore" clearable disabled style="flex: 1;" type="text"/>
                <span style="margin-left: 10px;">分</span>
              </el-row>
              <!-- 作业成绩-END -->
            </el-tab-pane>
          </el-tabs>

        </el-col>

      </el-row>
    </el-dialog>
    <!--PC端_作业任务预览_END-->

    <!--iPad端_作业任务预览_START-->
    <el-dialog v-else-if="isTablet" v-model="isOpenDialog" :title="dialogTitle" style="height: 93vh" width="95vw" @close="onCancel">
      <el-row>
        <span class="span_title_col"><span class="span_title_text">文章难度：</span>
          <!--选择字数翻译-START-->
          <span>
            <el-dropdown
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
        </span>
      </el-row>
      <el-divider style="margin: 6px 0 6px 0"/>
      <el-row :gutter="25" style="height: 100%;">

        <el-col :span="14">
          <TranslateSelection @update:translateText="handleSelectedText">
            <div class="article-content" v-html="articleValue"></div>
          </TranslateSelection>
        </el-col>

        <el-col :span="10">
          <el-tabs v-model="activeMobileTabName" class="demo-tabs">
            <el-tab-pane label="Translation" name="translation">
              <div class="article-content">
                <el-row>
                  <el-card ref="scrollRow" :style="dynamicCardStyle" class="article_right_fix">
                    <el-row>
                      <span style="color: #C03639">词典[鼠标长按左键在文章中右划选中]</span>
                    </el-row>
                    <a-comment>
                      <!--单词复制及收藏icon_START-->
                      <template #actions>
                      </template>
                      <!--单词复制及收藏icon_END-->
                      <!--翻译文本-->
                      <template #content>
                        <!--<span style="border-bottom: 1px solid #C8C9CC;width: 210px;display: inline-block;">-->
                        <!--  {{ translateText }}</span>-->
                        <el-input v-model="translateText" :autosize="true" type="textarea"/>
                        <el-row style="margin-top: 0.5vh">
                          <el-col :span="24">
                            <el-button class="article_right_btn" size="small" type="primary" @click="onTranslate">Search
                            </el-button>
                            <el-button class="article_right_btn" size="small" @click="onClear">Clear</el-button>
                          </el-col>
                        </el-row>
                      </template>
                    </a-comment>
                    <el-divider v-if="translateResult" style="margin-top: 0"/>
                    <el-scrollbar style="height: 57vh;">
                      <MyTranslateArticleWord ref="myTranslateArticleWord"/>
                    </el-scrollbar>
                  </el-card>
                </el-row>
              </div>
            </el-tab-pane>
            <el-tab-pane label="HomeWork" name="homeWork">
              <div class="homework-content">
                <el-row>
                  <el-col :span="24">
                    <div
                        v-for="(question, questionIndex) in questionListForm"
                        :key="questionIndex"
                        class="question-wrapper"
                    >
                      <div
                          class="question-card"
                          :data-question-index="questionIndex"
                      >
                        <!--题目内容_START-->
                        <div>
                          <!--题目_START-->
                          <div class="form-item">
                            <el-row>
                              <el-col style="font-weight: bold" :span="24">
                                <span>{{questionIndex+1}}. </span>
                                <span v-html="question.questionStem"></span></el-col>
                            </el-row>
                          </div>
                          <!--题目_END-->

                          <!--选项_START-->
                          <div class="form-item">
                            <div class="preview-options">
                              <div
                                  v-for="(option, optionIndex) in question.options"
                                  :key="optionIndex"
                                  class="preview-option"
                                  :class="{
                                    'preview-correct-answer': (question.answer === option),
                                    'preview-correct-error-answer': (queryForm.taskStatus===2 && question.stuAnswer === option && question.answer !== option)
                                  } "
                              >
                                <el-radio-group v-model="question.stuAnswer">
                                  <el-radio :label="option" style=" display: flex;
                                      align-items: center;
                                      white-space: normal;
                                      word-break: break-word;">
                                    <span class="option-label">{{ String.fromCharCode(65 + optionIndex) }}.</span>
                                    <span v-html="option"></span>
                                  </el-radio>
                                </el-radio-group>
                                <span v-if="queryForm.taskStatus===2">
                                  <span v-if="question.stuAnswer && question.answer === option" class="correct-mark-right">✓</span>
                                  <span v-if="question.stuAnswer === option && question.answer !== option" class="correct-mark-error">x</span>
                                </span>
                              </div>
                            </div>
                          </div>
                          <!--选项_END-->

                          <!--解析_START-->
                          <div class="form-item" v-if="question.explanation">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Explanation:</strong></div>
                                <div v-html="question.explanation"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--解析_END-->

                          <!--意图_START-->
                          <div class="form-item" v-if="question.comments">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Intention:</strong></div>
                                <div v-html="question.comments"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--意图_END-->

                        </div>
                        <!--题目内容_END-->
                      </div>
                    </div>
                  </el-col>
                </el-row>
                <!-- 保存-END -->
                <el-row style="margin-top: 10px; display: flex; flex-direction: column;">
                  <el-button v-if="queryForm.taskStatus===1 || queryForm.taskStatus===2" disabled
                             style="width: 100px" type="primary">已提交
                  </el-button>
                  <el-button :disabled="isOvertime" v-else style="width: 100px" type="primary" @click="onSubmit">提交</el-button>
                </el-row>
                <!-- 保存-END -->
              </div>
            </el-tab-pane>
            <el-tab-pane label="Score" name="score">
              <!-- 作业成绩-START -->
              <el-row class="margin_row">
                <span class="title_text">作业成绩：</span>
                <span class="score_title_tag">
                    <el-tag v-if="queryForm.taskStatus===2" type="danger">已批阅</el-tag>
                    <el-tag v-else-if="queryForm.taskStatus===1" type="warning">未批阅</el-tag>
                    <el-tag v-else type="info">未完成</el-tag>
                  </span>
              </el-row>
              <el-row class="margin_row" style="display: flex; align-items: center;">
                <el-input v-model="form.taskScore" clearable disabled style="flex: 1;" type="text"/>
                <span style="margin-left: 10px;">分</span>
              </el-row>
              <!-- 作业成绩-END -->
            </el-tab-pane>
          </el-tabs>

        </el-col>

      </el-row>
    </el-dialog>
    <!--iPad端_作业任务预览_END-->

    <!--移动端_作业任务文章详情预览_START-->
    <el-dialog v-else-if="isMobile && !isOpenMobileTask" v-model="isOpenDialog"
               :title="dialogTitle"
               style="height: 93vh"
               width="95vw" @close="onCancel">
      <el-row>
        <el-col :span="14">
          <span class="span_title_col"><span class="span_title_text">文章难度：</span>
          <!--选择字数翻译-START-->
          <span>
            <el-dropdown
                size="small"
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
        </span>
        </el-col>
        <el-col :span="10">
          <el-button style="float: right;width: 10vw"  size="small" type="success" @click="handleMobileOpenTask">Task</el-button>
          <el-button style="float: right;width: 10vw; margin-right: 2vw"  size="small" type="success" disabled>Translate</el-button>
        </el-col>
      </el-row>
      <el-divider style="margin: 6px 0 6px 0"/>
      <el-row :gutter="0" style="height: 100%">

        <el-col :span="24">
          <!--<TextSelectionPopup>-->
            <div class="article-content" v-html="articleValue"></div>
            <!--<template #popup="{ selectedText }">-->
            <!--  <div class="custom-popup">-->
            <!--    <p>自定义弹窗内容：</p>-->
            <!--    <p>你选中的文本是: <strong>{{ selectedText }}</strong></p>-->
            <!--    <button @click="handleCopy">自定义复制</button>-->
            <!--    <button @click="handleClosePopup">关闭弹窗</button>-->
            <!--  </div>-->
            <!--</template>-->
          <!--</TextSelectionPopup>-->
        </el-col>
      </el-row>
    </el-dialog>
    <!--移动端_作业任务列表预览_END-->
    <!--移动端_作业任务问题预览_START-->
    <el-dialog v-else-if="isMobile && isOpenMobileTask" v-model="isOpenDialog"
               :title="dialogTitle"
               style="height: 90vh"
               width="93vw" @close="onMobiileCancelTask">
      <el-row>
        <el-col :span="24">
          <el-tabs v-model="activeMobileTaskTabName" class="demo-tabs">
            <el-tab-pane label="HomeWork" name="homeWork">
              <div class="homework-content">
                <el-row>
                  <el-col :span="24">
                    <div
                        v-for="(question, questionIndex) in questionListForm"
                        :key="questionIndex"
                        class="question-wrapper"
                    >
                      <div
                          class="question-card"
                          :data-question-index="questionIndex"
                      >
                        <!--题目内容_START-->
                        <div>
                          <!--题目_START-->
                          <div class="form-item">
                            <el-row>
                              <el-col style="font-weight: bold" :span="24">
                                <span>{{questionIndex+1}}. </span>
                                <span v-html="question.questionStem"></span></el-col>
                            </el-row>
                          </div>
                          <!--题目_END-->

                          <!--选项_START-->
                          <div class="form-item">
                            <div class="preview-options">
                              <div
                                  v-for="(option, optionIndex) in question.options"
                                  :key="optionIndex"
                                  class="preview-option"
                                  :class="{
                                    'preview-correct-answer': (question.answer === option),
                                    'preview-correct-error-answer': (queryForm.taskStatus===2 && question.stuAnswer === option && question.answer !== option)
                                  } "
                              >
                                <el-radio-group v-model="question.stuAnswer">
                                  <el-radio :label="option" style=" display: flex;
                                      align-items: center;
                                      white-space: normal;
                                      word-break: break-word;">
                                    <span class="option-label">{{ String.fromCharCode(65 + optionIndex) }}.</span>
                                    <span v-html="option"></span>
                                  </el-radio>
                                </el-radio-group>
                                <span v-if="queryForm.taskStatus===2">
                                  <span v-if="question.stuAnswer && question.answer === option" class="correct-mark-right">✓</span>
                                  <span v-if="question.stuAnswer === option && question.answer !== option" class="correct-mark-error">x</span>
                                </span>
                              </div>
                            </div>
                          </div>
                          <!--选项_END-->

                          <!--解析_START-->
                          <div class="form-item" v-if="question.explanation">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Explanation:</strong></div>
                                <div v-html="question.explanation"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--解析_END-->

                          <!--意图_START-->
                          <div class="form-item" v-if="question.comments">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Intention:</strong></div>
                                <div v-html="question.comments"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--意图_END-->

                        </div>
                        <!--题目内容_END-->
                      </div>
                    </div>
                  </el-col>
                </el-row>
                <!-- 保存-END -->
                <!--<el-row style="margin-top: 10px; display: flex; flex-direction: column;">-->
                <el-row justify="center" style="margin: 10px 0 10px 0; ">
                  <el-col :span="22" style="text-align: center">
                    <el-button v-if="queryForm.taskStatus===1 || queryForm.taskStatus===2" disabled
                               style="width: 60vw" type="primary">已提交
                    </el-button>
                    <el-button :disabled="isOvertime" v-else style="width: 60vw" type="primary" @click="onSubmit">Submit</el-button>
                  </el-col>
                </el-row>
                <!-- 保存-END -->
              </div>
            </el-tab-pane>
            <el-tab-pane label="Score" name="score">
              <!-- 作业成绩-START -->
              <el-row class="margin_row">
                <span class="title_text">作业成绩：</span>
                <span class="score_title_tag">
                    <el-tag v-if="queryForm.taskStatus===2" type="danger">已批阅</el-tag>
                    <el-tag v-else-if="queryForm.taskStatus===1" type="warning">未批阅</el-tag>
                    <el-tag v-else type="info">未完成</el-tag>
                  </span>
              </el-row>
              <el-row class="margin_row" style="display: flex; align-items: center;">
                <el-input v-model="form.taskScore" clearable disabled style="flex: 1;" type="text"/>
                <span style="margin-left: 10px;">分</span>
              </el-row>
              <!-- 作业成绩-END -->
            </el-tab-pane>
          </el-tabs>

        </el-col>
      </el-row>
    </el-dialog>
    <!--移动端_作业任务文章详情预览_END-->
  </div>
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
const isOpenMobileTask = ref(false)
const activeMobileTaskTabName = ref('homeWork')


/** 移动端_点击任务 */
function handleMobileOpenTask() {
  isOpenMobileTask.value = true;
}
/** 移动端_点击取消任务 */
function onMobiileCancelTask() {
  isOpenMobileTask.value = false;
}

import TranslateSelection from '@/components/TranslateSelection.vue';
import MyTranslateArticleWord from './MyTranslateArticleWord.vue'
import {ElMessage} from "element-plus";
import {editForTea} from "@/api/task/taskPublishController.js";
import {ref} from "vue";
import {storeToRefs} from "pinia";
import useArticleInfoStore from "../../../store/modules/articleInfo.js";
import {listTranslateArticle} from "../../../api/article/translateArticle.js";
import {submitHomeWork} from "../../../api/task/taskPublishController.js";
import TextSelectionPopup  from '@/views/student/myTask/TextSelectionPopup.vue'

const articleInfoStore = useArticleInfoStore();
const {articleInfo} = storeToRefs(articleInfoStore);
const dropdownTitle = ref('Original');          // 下拉框Title
const isOpenDialog = ref();
const dialogTitle = ref();
const articleValue = ref();
const questionListForm = ref();
const questionAnswerListForm = ref();
const selectedAnswers = ref(new Array(questionListForm.length).fill(0));
const isEdit = ref(false);
const activeTabName = ref('homeWork')
const activeMobileTabName = ref('translation')
const myTranslateArticleWord = ref();
const translateText = ref('');
const translateResult = ref();
const isOvertime = ref(false)
const form = ref({
  taskScore: '',  // 评分
  taskComment: '' // 评语
})
const translateTypeList = ref([
  {label: '1300', value: '4'},
  {label: '1100', value: '3'},
  {label: '900', value: '2'},
  {label: '600', value: '1'}
])
const queryForm = ref({
  id: '',
  classId: '',
  taskStatus: '',
  taskScore: '',
  taskComment: ''
})

const queryParams = ref({
  id: "",
  classId: '',
  questionAnswerList: '',
});
const initialTop = '0vh';
const fixedTop = '20vh';
const fixAtPosition = 0.2; // 20% of the viewport height
const isShowWordCollectIcon = ref(false)
const rowStyle = ref({
  position: 'absolute',
  top: initialTop,
  width: '26vw',
  height: '80vh'
});

const emit = defineEmits([
  'call-handle-get-task-info',
  'call-get-task-list-dialog'
]);


// 动态计算卡片样式
const dynamicCardStyle = computed(() => {
  let width = '26vw' // 默认桌面端

  if (isMobile.value) width = '60vw'
  else if (isTablet.value) width = '37vw'

  return {
    ...rowStyle.value,
    width
  }
})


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
      getOverView(articleInfo.value.articleId, command.value)
      break;
    }
  }
}

/** 概述请求 */
function getOverView(id, gptId) {
  let req = {
    articleId: id,
    gptId: gptId
  }
  listTranslateArticle(req).then(res => {
    if (res.code === 200 && res.rows.length > 0) {
      // overViewValue.value = res.rows[0].translateContent
      articleValue.value = res.rows[0].translateContent
          .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
          .replace(/<figcaption class="caption">/gi,
              '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
          .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
    } else {
      ElMessage.warning('该文章未有概述信息!请联系管理员，添加概述信息')
      initArticle();
    }
  })
}

/** 清空 */
function onClear() {
  translateText.value = ""
  translateResult.value = ''
  isShowWordCollectIcon.value = false;
  if (!isMobile) {
    myTranslateArticleWord.value.clearTranslate()
  }

}

/** 翻译 */
const handleSelectedText = (text) => {
  translateText.value = text;
};

/** 翻译 */
function onTranslate() {
  if (translateText.value == null || translateText.value === '') {
    ElMessage.warning('请输入需要翻译的内容!')
  } else {
    const text = translateText.value.trim();

    // 判断是否为单词（通过正则判断是否只包含字母、可能带有撇号或连字符等）
    const isSingleWord = /^[a-zA-Z]+(?:['-]?[a-zA-Z]+)*$/.test(text);
    myTranslateArticleWord.value.getTranslateArray(text)
    if (isSingleWord) {
      // 是单词
      isShowWordCollectIcon.value = true;
    } else {
      // 短语或句子
      isShowWordCollectIcon.value = false;
    }
    translateResult.value = true;
  }
}

/** 提交作业 */
function onSubmit() {
  queryParams.value.questionAnswerList = questionListForm.value;
  submitHomeWork(queryParams.value).then(res => {
    if (res.code === 200) {
      queryForm.value.taskStatus = 1
      const req = {
        id: queryParams.value.id,
        classId: queryParams.value.classId
      }
      emit('call-handle-get-task-info', req);
      emit('call-get-task-list-dialog');
      ElMessage.success(res.msg)
    } else ElMessage.error(res.msg)
  })
}

/** 获取当前作业任务详情 */
function getTaskHomeworkDetail() {
  console.error('queryParams数据======>')
  console.error('taskInfoId==>',queryParams.value.id)
  console.error('classId==>',queryParams.value.classId)
}


function onCancel() {
  activeTabName.value = 'homeWork'
  selectedAnswers.value = new Array(questionListForm.value.length).fill(0);
}

function initArticle() {
  dropdownTitle.value = 'Original'
  articleValue.value = articleInfo.value.articleContent.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
  articleValue.value = articleInfo.value.articleContent
      .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
      .replace(/<figcaption class="caption">/gi,
          '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
      .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
}

// 更新选中值，并修改对应问题的options
function updateSelectedOption(index1) {
  const selectedOption = selectedAnswers.value[index1];
  questionListForm.value[index1].stuAnswer = selectedOption; // 替换为选中的值
};

/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param isOpenDialogValue     是否打开dialog
 * @param stuRowValue           学生数据
 * @param taskPublishConditionValue 文章任务草稿form
 * @param taskArticleInfoValue 文章任务草稿form
 * @param isOvertimeFlag 是否已超时
 */
function reset(dialogTitleValue, isOpenDialogValue, stuRowValue, taskPublishConditionValue, taskArticleInfoValue,isOvertimeFlag) {
  isOvertime.value = isOvertimeFlag;
  dialogTitle.value = dialogTitleValue;
  isOpenDialog.value = isOpenDialogValue;
  articleValue.value = taskPublishConditionValue.articleContent
      .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
      .replace(/<figcaption class="caption">/gi,
          '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
      .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');

  if (taskPublishConditionValue.questionAnswerList.length > 0) {
    questionListForm.value = taskPublishConditionValue.questionAnswerList
    taskPublishConditionValue.questionAnswerList.forEach((question, index) => {
      selectedAnswers.value[index] = question.stuAnswer;
    });
  } else {
    questionListForm.value = taskArticleInfoValue.questionList;
  }
  // 使用解构从 taskPublishConditionValue 中提取需要的属性
  const {taskStatus, taskScore, taskComment} = taskPublishConditionValue;
  queryForm.value = {taskStatus, taskScore, taskComment};
  queryForm.value.classId = taskPublishConditionValue.classId;
  form.value = {taskScore, taskComment}
  queryParams.value.id = taskArticleInfoValue.id
  queryParams.value.classId = taskPublishConditionValue.classId;
}

defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
:deep(.el-radio__input.is-checked+.el-radio__label) {
  color: #171616;
}
:deep(.el-dialog) {
  .el-dialog__header {
    padding: 10px 0 10px 10px;
  }

  .el-dialog__header + .el-dialog__body {
    padding: 0 10px 0 10px;
  }

  .el-dialog__body {
    padding: 0px;
  }

  .main {
  }
}

.ai_area_card {
  background-color: #efeded;
  margin: 10px 0 0 0;
  padding: 0;

  .question_title {
    font-weight: bold;
    font-size: 17px;
  }

  .question_txt {
    margin: 8px 0 8px 0;
  }
}

.title_text {
  font-weight: bold;
  font-size: 16px;
}

// 成绩tag
.score_title_tag {
  margin-left: auto;
}

// 标题text
.span_title_text {
  font-weight: bold;
  font-size: 16px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
}

.article-content {
  height: 80vh;
  overflow-y: auto;
  @media (max-width: 992px) {
    height: 84vh;
  }

  @media (max-width: 768px) {
    height: 74vh;
  }
}

.homework-content {
  height: 73vh;
  overflow-y: auto;
}

.margin_row {
  margin: 5px 0 5px 0;
}


// title列
.span_title_col {
  margin: 0 16px 0 0;
}

// title文本
.span_title_value {
  font-size: 16px;
}

// 答案解析
.answer_analysis {
  margin: 5px 0 5px 0px ;
  .answer_driver {
    margin: 4px 0 4px 0 ;
    padding: 0;
    height: 1.5px;
    background-color: #a9a9a9;
  }
  .answer_analysis_title {
    font-weight: bold;
    font-size: 14px;
  }
  .answer_analysis_value {
    color: #C03639;
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 15px;
    line-height: 1.6;
  }
}


/* 题目卡片样式 */
.question-card {
  background: white;
  border-radius: 12px;
  padding: 4px 0 0 4px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e4e7ed;
  transition: all 0.3s ease;

  .form-item {
    margin-bottom: 5px;
  }

  .form-label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #303133;
    font-size: 14px;
  }
  .options-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .option-item {
    border: 1px solid #e4e7ed;
    border-radius: 8px;
    padding: 12px;
    background: #fafafa;
    transition: all 0.3s ease;
  }

  .correct-option {
    border-color: #67c23a;
    background: #f0f9ff;
  }

  .option-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .option-radio {
    flex-shrink: 0;
  }

  .option-content-inline {
    flex: 1;
  }

  .preview-options {
    margin-top: 4px;
  }

  .preview-option {
    padding: 12px 16px;
    margin-bottom: 8px;
    border-radius: 6px;
    background-color: #FFFFFF;
    display: flex;
    align-items: center;
    position: relative;
  }

  .preview-correct-answer {
    background-color: #D4F5D4;
  }

  .preview-correct-error-answer {
    background-color: #FCD5D5;
  }

  .option-label {
    font-weight: 600;
    margin-right: 8px;
    color: #303133;
  }

  .correct-mark {
    position: absolute;
    right: 16px;
    color: #67c23a;
    font-weight: bold;
  }
  .correct-mark-right {
    position: absolute;
    right: 16px;
    color: #00b2ff;
    font-weight: bold;
  }
  .correct-mark-error {
    position: absolute;
    right: 16px;
    color: #d72121;
    font-weight: bold;
  }

  .preview-explanation {
    margin-top: 8px;
    padding: 6px 0 6px 4px;
    border-left: 4px solid #3399ff;
    background-color: #E6F2FF;
    //background-color: #fdf6ec;
    border-radius: 6px;
    //color: #e6a23c;
  }
  @media (max-width: 992px) {

  }

  @media (max-width: 768px) {
    padding: 4px 0 0 0;
  }
}
</style>

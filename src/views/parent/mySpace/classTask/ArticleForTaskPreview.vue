<!--【教师】文章预览-->
<template>
  <div>
    <el-dialog v-model="isOpenDialog" :title="dialogTitle"
               style="height: 95vh" width="95vw" @close="onCancel">
      <el-row>
        <span class="span_title_col"><span class="span_title_text">小组：</span>
          <span class="span_title_value">{{ stuValue.className }}</span>
        </span>
        <span class="span_title_col"><span class="span_title_text">学号：</span>
          <span class="span_title_value" v-if="stuValue.studentNumber">{{ stuValue.studentNumber }}</span>
          <span class="span_title_value" v-else>NAN</span>
        </span>
        <span class="span_title_col"><span class="span_title_text">姓名：</span>
          <span class="span_title_value" v-if="stuValue.studentName">{{ stuValue.studentName }}</span>
          <span class="span_title_value" v-else>NAN</span>
        </span>
      </el-row>
      <el-divider style="margin: 6px 0 6px 0"/>

      <!--非移动端_START-->
      <el-row v-if="isDesktop" :gutter="25" style="height: 100%;">

        <!--left_文章内容_START-->
        <el-col :span="10">
          <div class="article-content" v-html="articleForm"></div>
        </el-col>
        <!--left_文章内容_END-->

        <!--center_作业详情_START-->
        <el-col :span="8">

          <el-tabs v-model="tabActiveName">
            <el-tab-pane label="Homework Details" name="HomeworkDetails">
              <div class="home-content">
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
                                    'preview-correct-answer': (queryForm.taskStatus===2 && question.answer === option),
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
                          <div class="form-item" v-if="queryForm.taskStatus===2 && question.explanation">
                            <el-row>
                              <el-col :span="24" class="preview-explanation">
                                <div><strong>Explanation:</strong></div>
                                <div v-html="question.explanation"></div>
                              </el-col>
                            </el-row>
                          </div>
                          <!--解析_END-->

                          <!--意图_START-->
                          <div class="form-item" v-if="queryForm.taskStatus===2 && question.comments">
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
              </div>
            </el-tab-pane>
            <el-tab-pane label="Answer Explanation" name="AnswerExplanation">
              <div class="home-content">
                <el-row v-for="(item1, index1) in questionListForm" :key="index1" class="ai_area_card">
                  <el-col :span="24">
                    <el-row>
                      <span class="question_title">{{ item1.questionStem }}</span>
                    </el-row>
                    <el-radio-group disabled v-model="selectedAnswers[index1]">
                      <!--<el-row v-for="(item2, index2) in item1.options" :key="index2">-->
                      <el-radio disabled v-for="(item2, index2) in item1.options" :label="item2" :value="index2">
                        <el-row>
                          <span class="question_txt" style="color: #409EFF" v-if="item2 === selectedAnswers[index1]">{{ item2 }}</span>
                          <span class="question_txt" v-else>{{ item2 }}</span></el-row>
                      </el-radio>
                      <!--</el-row>-->
                    </el-radio-group>
                    <div class="answer_analysis">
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
              </div>
            </el-tab-pane>
          </el-tabs>

        </el-col>
        <!--center_作业详情_END-->

        <el-col :span="6">
          <!-- 作业成绩-START -->
          <el-row class="margin_row">
            <span class="title_text">作业成绩：</span>
            <span class="score_title_tag">
                <el-tag v-if="queryForm.taskStatus===2" type="danger">已批阅</el-tag>
                <el-tag v-if="queryForm.taskStatus===1" type="warning">未批阅</el-tag>
                <el-tag v-if="queryForm.taskStatus===0" type="info">成员未完成</el-tag>
              </span>
          </el-row>
          <el-row class="margin_row" style="display: flex; align-items: center;">
            <el-input type="text" v-model="form.taskScore" clearable placeholder="请输入成绩" style="flex: 1;"/>
            <span style="margin-left: 10px;">分</span>
          </el-row>
          <!-- 作业成绩-END -->

          <!-- 评语-START -->
          <el-row class="margin_row"><span class="title_text">评语：</span></el-row>
          <el-row class="margin_row">
            <Editor v-model="form.taskComment" :min-height="92"/>
          </el-row>
          <!-- 评语-END -->

          <!-- 保存-END -->
          <el-row style="margin-top: 110px; display: flex; flex-direction: column;">
            <el-button style="width: 100px" type="primary" @click="onSubmit">保存</el-button>
          </el-row>
          <!-- 保存-END -->
        </el-col>

      </el-row>
      <!--非移动端_END-->

      <!--移动端_START-->
      <el-row v-if="!isDesktop" style="height: 100%;">
        <el-col :span="24">
          <el-tabs v-model="mobileTabActiveName">
            <el-tab-pane label="Article Details" name="ArticleDetails">
              <el-row>
                <el-col :span="24">
                  <div class="article-content" v-html="articleForm"></div>
                </el-col>
              </el-row>
            </el-tab-pane>
            <el-tab-pane label="Homework Details" name="HomeworkDetails">
              <div class="home-content">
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
                                    'preview-correct-answer': (queryForm.taskStatus===2 && question.answer === option),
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
                        <div class="form-item" v-if="queryForm.taskStatus===2 && question.explanation">
                          <el-row>
                            <el-col :span="24" class="preview-explanation">
                              <div><strong>Explanation:</strong></div>
                              <div v-html="question.explanation"></div>
                            </el-col>
                          </el-row>
                        </div>
                        <!--解析_END-->

                        <!--意图_START-->
                        <div class="form-item" v-if="queryForm.taskStatus===2 && question.comments">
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
              </div>
            </el-tab-pane>
            <el-tab-pane label="Answer Explanation" name="AnswerExplanation">
              <div class="home-content">
                <el-row v-for="(item1, index1) in questionListForm" :key="index1" class="ai_area_card">
                  <el-col :span="24">
                    <el-row>
                      <span class="question_title">{{ item1.questionStem }}</span>
                    </el-row>
                    <el-radio-group disabled v-model="selectedAnswers[index1]">
                      <!--<el-row v-for="(item2, index2) in item1.options" :key="index2">-->
                      <el-radio disabled v-for="(item2, index2) in item1.options" :label="item2" :value="index2">
                        <el-row>
                          <span class="question_txt" style="color: #409EFF" v-if="item2 === selectedAnswers[index1]">{{ item2 }}</span>
                          <span class="question_txt" v-else>{{ item2 }}</span></el-row>
                      </el-radio>
                      <!--</el-row>-->
                    </el-radio-group>
                    <div class="answer_analysis">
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
              </div>
            </el-tab-pane>
            <el-tab-pane label="Scope" name="Scope">
              <el-row>
                <el-col :span="24">
                  <el-row class="margin_row">
                    <span class="title_text">作业成绩：</span>
                    <span class="score_title_tag">
                      <el-tag v-if="queryForm.taskStatus===2" type="danger">已批阅</el-tag>
                      <el-tag v-if="queryForm.taskStatus===1" type="warning">未批阅</el-tag>
                      <el-tag v-if="queryForm.taskStatus===0" type="info">成员未完成</el-tag>
                    </span>
                  </el-row>
                  <el-row class="margin_row" style="display: flex; align-items: center;">
                    <el-input type="text" v-model="form.taskScore" clearable placeholder="请输入成绩" style="flex: 1;"/>
                    <span style="margin-left: 10px;">分</span>
                  </el-row>
                </el-col>
              </el-row>
            </el-tab-pane>
          </el-tabs>

        </el-col>
      </el-row>
      <!--移动端_END-->

    </el-dialog>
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

import Editor from './Editor.vue'

import {ElMessage} from "element-plus";
import {editForTea} from "../../../../api/task/taskPublishController.js";

const isOpenDialog = ref();
const dialogTitle = ref();
const articleForm = ref();
const questionListForm = ref();
const selectedAnswers = ref(new Array(questionListForm.length).fill(0));
const isEdit = ref(false);
const stuValue = ref({})
const tabActiveName = ref('HomeworkDetails')
const mobileTabActiveName = ref('ArticleDetails')
const form = ref({
  taskScore: '',  // 评分
  taskComment: '' // 评语
})
const queryForm = ref({
  id: '',
  classId: '',
  studentId: '',
  taskStatus: '',
  taskScore: '',
  taskComment: ''
})

function onSubmit() {
  let numValue = form.value.taskScore
  if (isNaN(numValue) || Number(numValue) < 0) {
    ElMessage.warning("作业成绩是得数字或者不小于0")
  }
  queryForm.value.taskStatus = '2'  // 已评分
  queryForm.value.taskScore = form.value.taskScore
  queryForm.value.taskComment = form.value.taskDescription
  editForTea(queryForm.value).then(res=>{
    if (res.code === 200) ElMessage.success(res.msg)
    else ElMessage.error(res.msg)
  })
}

function onCancel() {
  selectedAnswers.value = new Array(questionListForm.length).fill(0);
}

/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param isOpenDialogValue     是否打开dialog
 * @param taskArticleInfoValue 文章任务草稿form
 * @param taskPublishConditionValue 文章任务草稿form
 */
function reset(dialogTitleValue, isOpenDialogValue, stuRowValue, taskArticleInfoValue, taskPublishConditionValue) {
  console.log('taskArticleInfoValue====')
  console.log(taskArticleInfoValue)
  console.log('taskPublishConditionValue====')
  console.log(taskPublishConditionValue)

  dialogTitle.value = dialogTitleValue;
  isOpenDialog.value = isOpenDialogValue;
  stuValue.value = stuRowValue;
  articleForm.value = taskArticleInfoValue.articleContent
      .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
      .replace(/<figcaption class="caption">/gi,
          '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
      .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');

  // console.log('taskPublishConditionValue')
  // console.log(taskPublishConditionValue)

  if (taskPublishConditionValue.questionAnswerList.length > 0) {
    questionListForm.value = taskPublishConditionValue.questionAnswerList
    taskPublishConditionValue.questionAnswerList.forEach((question, index) => {
      selectedAnswers.value[index] = question.stuAnswer;
    });
  } else {
    questionListForm.value = taskArticleInfoValue.questionList;
  }

  // 使用解构从 taskPublishConditionValue 中提取需要的属性
  const { id, studentId, taskStatus, taskScore, taskComment } = taskPublishConditionValue;
  queryForm.value = { id, studentId, taskStatus, taskScore, taskComment };
  queryForm.value.classId = stuRowValue.classId;
  form.value = { taskScore, taskComment}
}

defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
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
  margin: 10px 0 10px 0;
  padding: 0;

  .question_title {
    font-weight: bold;
    font-size: 17px;
  }

  .question_txt {
    margin: 8px 0 8px 0;
    display: inline-block;
    width: 100%;
    word-wrap: break-word;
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
}

.article-content {
  height: 79vh;
  overflow-y: auto;
  @media (max-width: 768px) {
    height: 70vh;
  }
}

.home-content {
  height: 72vh;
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

// 答案
.answer {
  margin: 5px 0 5px 0px ;
  .answer_driver {
    margin: 4px 0 4px 0 ;
    padding: 0;
    height: 1.5px;
    background-color: #a9a9a9;
  }
  .answer_title {
    font-weight: bold;
    font-size: 14px;
  }
  .answer_value {
    color: #C03639;
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 15px;
    line-height: 1.6;
  }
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

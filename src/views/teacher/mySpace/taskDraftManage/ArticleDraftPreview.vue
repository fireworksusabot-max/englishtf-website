<!--【教师】文章草稿预览-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body
             :width="isDesktop? '60vw':'96vw'" @close="onCancel">
    <el-row>
      <div class="english-article-title">{{ articleTitleValue }}</div>
    </el-row>
    <el-row>
      <el-col :span="24">
        <div class="article-content" v-html="articleForm"></div>
        <el-divider/>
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
                      </div>
                    </div>
                  </div>
                  <!--选项_END-->


                </div>
                <!--题目内容_END-->
              </div>
            </div>
          </el-col>
        </el-row>
        <el-row :justify="'center'">
          <el-button type="primary" style="width: 300px;height: 35px;font-size: 16px;margin: 8px 0 0 0" disabled @click="onSubmit">submit</el-button>
        </el-row>

      </el-col>
    </el-row>
  </el-dialog>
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

import {ElMessage} from "element-plus";

const articleTitleValue = ref()
const isOpenDialog = ref();
const dialogTitle = ref();
const articleForm = ref();
const questionListForm = ref();
const selectedAnswers = ref(new Array(questionListForm.length).fill(0));
const isEdit = ref(false);

function onSubmit() {
  if (selectedAnswers.value.length !== questionListForm.length) {
    ElMessage.warning("Make sure all questions are answered.")
  }
  // console.log(selectedAnswers.value)
}
function onCancel() {
  selectedAnswers.value = new Array(questionListForm.length).fill(0);
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param isOpenDialogValue     是否打开dialog
 * @param articleDraftFormValue 文章任务草稿form
 */
function reset(dialogTitleValue, isOpenDialogValue, articleFormValue, questionListFormValue) {

  articleTitleValue.value = articleFormValue.articleTitle
  dialogTitle.value = dialogTitleValue;
  isOpenDialog.value = isOpenDialogValue;
  articleForm.value = articleFormValue.articleContent
      .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
      .replace(/<figcaption class="caption">/gi,
          '<figcaption class="caption" style=" font-size: 0.8em; color: #666;font-style: italic; text-align:center; margin-top:5px;">')
      .replace(/<p(.*?)>/gi, '<p$1 style="font-family:Arial, sans-serif; font-size:16px; line-height:1.5; color:#333; margin-bottom:1em;">');
  questionListForm.value = questionListFormValue;
}

defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
.english-article-title {
  font-weight: 600;          /* 加粗程度适中（比 bold 更现代） */
  text-align: center;         /* 水平居中 */
  font-size: 1.25rem;         /* 18px → rem 单位更灵活 */
  font-family: 'Arial', sans-serif;  /* 英文无衬线字体 */
  letter-spacing: 0.5px;      /* 轻微字距，提升可读性 */
  text-transform: capitalize; /* 英文首字母大写（可选） */
  margin: 0 auto;             /* 确保在 el-row 内居中 */
  padding: 0 0 0.5rem 0;         /* 上下留白 */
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
    margin: 5px 0 5px 0;
  }
}

</style>

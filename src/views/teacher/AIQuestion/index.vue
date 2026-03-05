<template>

  <el-drawer
      v-model="isOpenDrawer"
      :size="isDesktop? '1200': isTablet? '700': '350'"
  >
    <!--表头_START-->
    <template #header style="padding: 0">
      <!--非移动端_drawTitle_START-->
      <div v-if="!isMobile" class="header">
        <span v-if="isShowEditQuestion">编辑题目</span>
        <span v-if="!isShowEditQuestion">题目详情</span>
        <div class="header-actions">
          <el-button v-if="!isShowEditQuestion" type="primary" @click="handleShowEditQuestion">
            <el-icon><Edit /></el-icon>
            编辑题目
          </el-button>
          <el-button v-if="isShowEditQuestion" type="danger" @click="saveQuestions">
            <el-icon><Check /></el-icon>
            保存题目
          </el-button>
          <el-button type="warning" @click="addQuestion">
            <el-icon><Plus /></el-icon>
            添加题目
          </el-button>

          <el-button type="success" @click="clearSavedData" plain>
            <el-icon><Delete /></el-icon>
            重置为默认题目
          </el-button>
        </div>
      </div>
      <!--非移动端_drawTitle_END-->

      <!--移动端_drawTitle_START-->
      <div v-if="isMobile" class="header">
        <el-row style="width: 100%">
          <el-col :span="6">
            <span v-if="isShowEditQuestion">题目编辑</span>
            <span v-if="!isShowEditQuestion">题目详情</span>
          </el-col>
          <el-col :span="18">
            <el-row>
              <el-col :span="24">
                <el-button type="primary" size="small" link @click="isShowEditQuestion = true">
                  编辑题目
                </el-button>
                <el-button type="warning" size="small" link @click="addQuestion">
                  添加题目
                </el-button>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-button type="danger" size="small" link @click="saveQuestions">
                  保存题目
                </el-button>
                <el-button type="success" size="small" link  @click="clearSavedData" plain>
                  重置系统题目
                </el-button>
              </el-col>
            </el-row>
            <el-row>

            </el-row>
          </el-col>
        </el-row>

        <!--<div class="header-actions">-->
        <!--  <el-button type="primary" @click="isShowEditQuestion = true">-->
        <!--    <el-icon><Edit /></el-icon>-->
        <!--    编辑题目-->
        <!--  </el-button>-->
        <!--  <el-button type="warning" @click="addQuestion">-->
        <!--    <el-icon><Plus /></el-icon>-->
        <!--    添加题目-->
        <!--  </el-button>-->
        <!--  <el-button type="danger" @click="saveQuestions">-->
        <!--    <el-icon><Check /></el-icon>-->
        <!--    保存题目-->
        <!--  </el-button>-->
        <!--  <el-button type="success" @click="clearSavedData" plain>-->
        <!--    <el-icon><Delete /></el-icon>-->
        <!--    重置为系统题目-->
        <!--  </el-button>-->
        <!--</div>-->
      </div>
      <!--移动端_drawTitle_END-->

    </template>
    <!--表头_END-->

    <!--非移动端_START-->
    <div v-if="!isMobile" class="quiz-editor-container">
      <!--编辑题目_START-->
      <div v-if="isShowEditQuestion">
        <!-- 滚动容器_START -->
        <div class="scroll-content">
          <el-row>
            <el-col :span="24">
              <!--题目_START-->
              <div class="questions-list">
                <div
                    v-for="(question, questionIndex) in questions"
                    :key="questionIndex"
                    class="question-wrapper"
                >
                  <!-- 分割线_START -->
                  <div
                      v-if="questionIndex > 0"
                      class="question-divider"
                  >
                    <div class="divider-line"></div>
                  </div>
                  <!-- 分割线_END -->

                  <!--题目列表_START-->
                  <div
                      class="question-card"
                      :data-question-index="questionIndex"
                  >
                    <!--题目表头_START-->
                    <div class="question-header">
                      <span class="question-number">Question {{ questionIndex+1 }}</span>
                      <div class="question-actions">
                        <el-button
                            v-if="questionIndex > 0"
                            type="info"
                            size="small"
                            @click="moveQuestionUp(questionIndex)"
                            link
                        >
                          <el-icon><ArrowUp /></el-icon>
                          上移
                        </el-button>
                        <el-button
                            v-if="questionIndex < questions.length - 1"
                            type="info"
                            size="small"
                            @click="moveQuestionDown(questionIndex)"
                            link
                        >
                          <el-icon><ArrowDown /></el-icon>
                          下移
                        </el-button>
                        <el-button
                            v-if="question.isShowEditQuestionBtn"
                            type="primary"
                            size="small"
                            @click="editQuestion(questionIndex)"
                            link
                        >
                          <el-icon><Edit /></el-icon>
                          编辑
                        </el-button>
                        <el-button
                            v-if="!question.isShowEditQuestionBtn"
                            type="primary"
                            size="small"
                            @click="saveQuestionByOne(questionIndex)"
                            link
                        >
                          <el-icon><Check /></el-icon>
                          保存
                        </el-button>
                        <el-button
                            type="danger"
                            size="small"
                            @click="removeQuestion(questionIndex)"
                            :disabled="questions.length <= 1"
                            link
                        >
                          <el-icon><Delete /></el-icon>
                          删除
                        </el-button>
                      </div>
                    </div>
                    <!--题目表头_END-->
                    <!--题目内容_START-->
                    <div class="question-content">
                      <div class="form-item">
                        <div v-if="question.isEdit">
                          <label class="form-label">
                            <div class="form-item-label">
                              <span>Question</span>
                            </div>
                          </label>
                          <el-input v-model="question.questionStem" type="textarea" />
                        </div>
                        <el-row v-if="!question.isEdit">
                          <el-col :span="24"><span v-html="question.questionStem"></span></el-col>
                        </el-row>
                      </div>

                      <div class="form-item">
                        <div v-if="question.isEdit">
                          <label class="form-label">
                            <div class="form-item-label">
                              <span>Option Settings</span>
                            </div>
                            <div class="options-container">
                              <div
                                  v-for="(option, optionIndex) in question.options"
                                  :key="optionIndex"
                                  class="option-item"
                                  :class="{ 'correct-option': question.answerIndex === optionIndex }"
                              >
                                <div class="option-header">
                                  <!--<div class="option-radio">-->
                                  <el-radio
                                      :model-value="question.answerIndex"
                                      :value="optionIndex"
                                      @change="setCorrectAnswer(questionIndex, optionIndex)"
                                  >
                                    {{ String.fromCharCode(65 + optionIndex) }}.
                                  </el-radio>
                                  <!--</div>-->
                                  <div class="option-content-inline">
                                    <el-input
                                        type="textarea"
                                        v-model="question.options[optionIndex]"
                                        placeholder="请输入选项内容"
                                        class="option-input"
                                        @input="updateOptionContent(questionIndex, optionIndex, $event)"
                                    />
                                  </div>
                                  <div class="option-toolbar">
                                    <el-button-group size="small">
                                      <el-tooltip content="添加选项" placement="top">
                                        <el-button @click="addOptionAfter(questionIndex, optionIndex)">
                                          <el-icon><Plus /></el-icon>
                                        </el-button>
                                      </el-tooltip>

                                      <el-tooltip content="向上移动" placement="top">
                                        <el-button
                                            @click="moveOptionUp(questionIndex, optionIndex)"
                                            :disabled="optionIndex === 0"
                                        >
                                          <el-icon><ArrowUp /></el-icon>
                                        </el-button>
                                      </el-tooltip>

                                      <el-tooltip content="向下移动" placement="top">
                                        <el-button
                                            @click="moveOptionDown(questionIndex, optionIndex)"
                                            :disabled="optionIndex === question.options.length - 1"
                                        >
                                          <el-icon><ArrowDown /></el-icon>
                                        </el-button>
                                      </el-tooltip>


                                      <el-tooltip content="设为正确答案" placement="top">
                                        <el-button
                                            @click="setCorrectAnswer(questionIndex, optionIndex)"
                                            :type="question.answerIndex === optionIndex ? 'success' : 'default'"
                                        >
                                          <el-icon><Check /></el-icon>
                                        </el-button>
                                      </el-tooltip>

                                      <el-tooltip content="删除选项" placement="top">
                                        <el-button
                                            type="danger"
                                            @click="removeOption(questionIndex, optionIndex)"
                                            :disabled="question.options.length <= 2"
                                        >
                                          <el-icon><Delete /></el-icon>
                                        </el-button>
                                      </el-tooltip>
                                    </el-button-group>
                                  </div>
                                </div>

                                <!-- 富文本编辑器 -->
                                <div v-if="option.showRichEditor" class="option-rich-editor">
                                  <RichTextEditor
                                      v-model="option.richContent"
                                      :height="120"
                                      :minHeight="80"
                                      :fileSize="5"
                                      type="url"
                                      @update:modelValue="syncRichToSimple(questionIndex, optionIndex, $event)"
                                  />
                                  <div class="rich-editor-actions">
                                    <el-button size="small" @click="applyRichContent(questionIndex, optionIndex)">
                                      应用
                                    </el-button>
                                    <el-button size="small" @click="toggleRichEditor(questionIndex, optionIndex)">
                                      取消
                                    </el-button>
                                  </div>
                                </div>
                              </div>

                              <el-button
                                  type="dashed"
                                  @click="addOption(questionIndex)"
                                  class="add-option-btn"
                                  :disabled="question.options.length >= 6"
                              >
                                <el-icon><Plus /></el-icon>
                                添加选项
                              </el-button>
                            </div>
                          </label>
                        </div>

                        <div v-if="!question.isEdit" class="options-container">
                          <div
                              v-for="(option, optionIndex) in question.options"
                              :key="optionIndex"
                              class="option-item"
                              :class="{ 'correct-option': question.answerIndex === optionIndex }"
                          >
                            <div class="option-header">
                              <div class="option-radio">
                                  <span>
                                    {{ String.fromCharCode(65 + optionIndex) }}.
                                  </span>
                              </div>
                              <div class="option-content-inline">
                                <span>{{option}}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div class="form-item">
                        <label class="form-label">Answer</label>
                        <div class="correct-answer-display">
                          <!--v-if="question.correctAnswer"-->
                          <el-tag
                              v-if="question.answerIndex >= 0"
                              type="success"
                              size="large"
                              class="answer-tag"
                          >
                            {{ getCorrectAnswerLabel(question) }}
                          </el-tag>
                          <el-tag v-else type="danger" size="large">
                            请设置正确答案
                          </el-tag>
                        </div>
                      </div>

                      <div class="form-item">
                        <div class="form-item-label">
                          <label class="form-label">Explanation(option)</label>
                        </div>
                        <el-row v-if="question.isEdit"  >
                          <el-col :span="24">
                            <RichTextEditor
                                v-model="question.explanation"
                                :height="120"
                                :minHeight="80"
                                :fileSize="5"
                                type="url"
                            />
                          </el-col>
                        </el-row>

                        <el-row v-if="!question.isEdit"><el-col :span="24">
                          <div class="preview-explanation-edit" v-if="question.explanation" v-html="question.explanation"></div>
                          <div v-else><el-empty description="No Data"/></div>
                        </el-col></el-row>
                      </div>

                      <div class="form-item">
                        <div class="form-item-label">
                          <label class="form-label">Intention(option)</label>
                        </div>
                        <el-row v-if="question.isEdit">
                          <el-col :span="24">
                            <RichTextEditor
                                v-model="question.comments"
                                :height="120"
                                :minHeight="80"
                                :fileSize="5"
                                type="url"
                            />
                          </el-col>
                        </el-row>

                        <el-row v-if="!question.isEdit"><el-col :span="24">
                          <div class="preview-explanation-edit" v-if="question.comments" v-html="question.comments"></div>
                          <div v-else><el-empty description="No Data"/></div>
                        </el-col></el-row>
                      </div>
                    </div>
                    <!--题目内容_END-->
                  </div>
                  <!--题目列表_END-->
                </div>
              </div>
              <!--题目_END-->
            </el-col>
          </el-row>
        </div>
        <!-- 滚动容器_END -->


      </div>
      <!--编辑题目_END-->

      <!-- 预览题目_START -->
      <div v-else class="preview-content">
        <div
            v-for="(question, index) in questions"
            :key="question.id"
            class="preview-question"
        >
          <el-row>{{ index + 1 }}. <span v-html="question.questionStem"></span></el-row>
          <div class="preview-options">
            <!--:class="{ 'preview-correct': question.correctAnswer === option.id }"-->
            <div
                v-for="(option, optionIndex) in question.options"
                :key="optionIndex"
                class="preview-option"
                :class="{ 'preview-correct': question.answerIndex === optionIndex }"
            >
              <span class="option-label">{{ String.fromCharCode(65 + optionIndex) }}.</span>
              <span v-html="option"></span>
              <span v-if="question.answerIndex === optionIndex" class="correct-mark">✓</span>
              <!--<span v-if="question.correctAnswer === option" class="correct-mark">✓</span>-->
            </div>
          </div>
          <div v-if="question.explanation" class="preview-explanation">
            <div><strong>Explanation:</strong></div>
            <div v-html="question.explanation"></div>
          </div>
          <div v-if="question.comments" class="preview-explanation">
            <div><strong>Intention:</strong></div>
            <div v-html="question.comments"></div>
          </div>
          <el-divider style="margin: 2vh 0 2vh 0" />
        </div>
      </div>
      <!-- 预览题目_END -->
    </div>
    <!--非移动端_END-->

    <!--移动端_START-->
    <div v-if="isMobile" class="quiz-editor-container">
      <!--编辑题目_START-->
      <div v-if="isShowEditQuestion">
        <!-- 滚动容器_START -->
        <div class="scroll-content">
          <el-row>
            <el-col :span="24">
              <!--题目_START-->
              <div class="questions-list">
                <div
                    v-for="(question, questionIndex) in questions"
                    :key="questionIndex"
                    class="question-wrapper"
                >
                  <!-- 分割线和拖拽手柄_START -->
                  <div
                      v-if="questionIndex > 0"
                      class="question-divider"

                  >
                    <div class="divider-line"></div>

                  </div>
                  <!-- 分割线和拖拽手柄_END -->

                  <!--题目列表_START-->
                  <div
                      class="question-card"
                      :data-question-index="questionIndex"
                  >
                    <!--题目表头_START-->
                    <div class="question-header">
                      <span class="question-number">Question {{ questionIndex+1 }}</span>
                      <div class="question-actions">
                        <el-button
                            v-if="questionIndex > 0"
                            type="info"
                            size="small"
                            @click="moveQuestionUp(questionIndex)"
                            link
                        >
                          <el-icon><ArrowUp /></el-icon>
                          上移
                        </el-button>
                        <el-button
                            v-if="questionIndex < questions.length - 1"
                            type="info"
                            size="small"
                            @click="moveQuestionDown(questionIndex)"
                            link
                        >
                          <el-icon><ArrowDown /></el-icon>
                          下移
                        </el-button>
                        <el-button
                            v-if="question.isShowEditQuestionBtn"
                            type="primary"
                            size="small"
                            @click="editQuestion(questionIndex)"
                            link
                        >
                          <el-icon><Edit /></el-icon>
                          编辑
                        </el-button>
                        <el-button
                            v-if="!question.isShowEditQuestionBtn"
                            type="primary"
                            size="small"
                            @click="saveQuestionByOne(questionIndex)"
                            link
                        >
                          <el-icon><Check /></el-icon>
                          保存
                        </el-button>
                        <el-button
                            type="danger"
                            size="small"
                            @click="removeQuestion(questionIndex)"
                            :disabled="questions.length <= 1"
                            link
                        >
                          <el-icon><Delete /></el-icon>
                          删除
                        </el-button>
                      </div>
                    </div>
                    <!--题目表头_END-->
                    <!--题目内容_START-->
                    <div class="question-content">
                      <div class="form-item">
                        <div v-if="question.isEdit">
                          <label class="form-label">
                            <div class="form-item-label">
                              <span>题目内容</span>
                            </div>
                          </label>
                          <el-input v-model="question.questionStem" type="textarea" />
                        </div>
                        <el-row v-if="!question.isEdit">
                          <el-col :span="24"><span v-html="question.questionStem"></span></el-col>
                        </el-row>
                      </div>

                      <div class="form-item">
                        <div v-if="question.isEdit">
                          <label class="form-label">
                            <div class="form-item-label">
                              <span>Option Settings</span>
                            </div>
                            <div class="options-container">
                              <div
                                  v-for="(option, optionIndex) in question.options"
                                  :key="optionIndex"
                                  class="option-item"
                                  :class="{ 'correct-option': question.answerIndex === optionIndex }"
                              >
                                <el-row>
                                  <!--<div class="option-radio">-->
                                  <el-radio
                                      :model-value="question.answerIndex"
                                      :value="optionIndex"
                                      @change="setCorrectAnswer(questionIndex, optionIndex)"
                                  >
                                    {{ String.fromCharCode(65 + optionIndex) }}.
                                  </el-radio>
                                  <!--</div>-->
                                  <div class="option-content-inline">
                                    <el-input
                                        type="textarea"
                                        v-model="question.options[optionIndex]"
                                        placeholder="请输入选项内容"
                                        class="option-input"
                                    />
                                    <!--@input="updateOptionContent(questionIndex, optionIndex, $event)"-->
                                  </div>
                                </el-row>
                                <el-row style="margin: 1vh 0 1vh 0">
                                  <el-col :span="24">
                                    <el-button-group size="small" style="display: flex; justify-content: flex-end;">
                                      <el-tooltip content="添加选项" placement="top">
                                        <el-button @click="addOptionAfter(questionIndex, optionIndex)">
                                          <el-icon><Plus /></el-icon>
                                        </el-button>
                                      </el-tooltip>

                                      <el-tooltip content="向上移动" placement="top">
                                        <el-button
                                            @click="moveOptionUp(questionIndex, optionIndex)"
                                            :disabled="optionIndex === 0"
                                        >
                                          <el-icon><ArrowUp /></el-icon>
                                        </el-button>
                                      </el-tooltip>

                                      <el-tooltip content="向下移动" placement="top">
                                        <el-button
                                            @click="moveOptionDown(questionIndex, optionIndex)"
                                            :disabled="optionIndex === question.options.length - 1"
                                        >
                                          <el-icon><ArrowDown /></el-icon>
                                        </el-button>
                                      </el-tooltip>


                                      <el-tooltip content="设为正确答案" placement="top">
                                        <el-button
                                            @click="setCorrectAnswer(questionIndex, optionIndex)"
                                            :type="question.answerIndex === optionIndex ? 'success' : 'default'"
                                        >
                                          <el-icon><Check /></el-icon>
                                        </el-button>
                                      </el-tooltip>

                                      <el-tooltip content="删除选项" placement="top">
                                        <el-button
                                            type="danger"
                                            @click="removeOption(questionIndex, optionIndex)"
                                            :disabled="question.options.length <= 2"
                                        >
                                          <el-icon><Delete /></el-icon>
                                        </el-button>
                                      </el-tooltip>
                                    </el-button-group>
                                  </el-col>
                                </el-row>
                                <!--<div class="option-header">-->
                                <!--  <div class="option-radio">-->
                                <!--    &lt;!&ndash;<el-radio&ndash;&gt;-->
                                <!--    &lt;!&ndash;    :model-value="question.correctAnswer"&ndash;&gt;-->
                                <!--    &lt;!&ndash;    :value="option.id"&ndash;&gt;-->
                                <!--    &lt;!&ndash;    @change="setCorrectAnswer(questionIndex, option.id)"&ndash;&gt;-->
                                <!--    &lt;!&ndash;&gt;&ndash;&gt;-->
                                <!--    <el-radio-->
                                <!--        :model-value="question.correctAnswer"-->
                                <!--        :value="optionIndex"-->
                                <!--        @change="setCorrectAnswer(questionIndex, optionIndex)"-->
                                <!--    >-->
                                <!--      {{ String.fromCharCode(65 + optionIndex) }}.-->
                                <!--    </el-radio>-->
                                <!--  </div>-->
                                <!--  <div class="option-content-inline">-->
                                <!--    <el-input-->
                                <!--        v-model="option.content"-->
                                <!--        placeholder="请输入选项内容"-->
                                <!--        class="option-input"-->
                                <!--        @input="updateOptionContent(questionIndex, optionIndex, $event)"-->
                                <!--    />-->
                                <!--  </div>-->
                                <!--  <div class="option-toolbar">-->
                                <!--    <el-button-group size="small">-->
                                <!--      <el-tooltip content="添加选项" placement="top">-->
                                <!--        <el-button @click="addOptionAfter(questionIndex, optionIndex)">-->
                                <!--          <el-icon><Plus /></el-icon>-->
                                <!--        </el-button>-->
                                <!--      </el-tooltip>-->

                                <!--      <el-tooltip content="向上移动" placement="top">-->
                                <!--        <el-button-->
                                <!--            @click="moveOptionUp(questionIndex, optionIndex)"-->
                                <!--            :disabled="optionIndex === 0"-->
                                <!--        >-->
                                <!--          <el-icon><ArrowUp /></el-icon>-->
                                <!--        </el-button>-->
                                <!--      </el-tooltip>-->

                                <!--      <el-tooltip content="向下移动" placement="top">-->
                                <!--        <el-button-->
                                <!--            @click="moveOptionDown(questionIndex, optionIndex)"-->
                                <!--            :disabled="optionIndex === question.options.length - 1"-->
                                <!--        >-->
                                <!--          <el-icon><ArrowDown /></el-icon>-->
                                <!--        </el-button>-->
                                <!--      </el-tooltip>-->


                                <!--      <el-tooltip content="设为正确答案" placement="top">-->
                                <!--        <el-button-->
                                <!--            @click="setCorrectAnswer(questionIndex, option.id)"-->
                                <!--            :type="question.correctAnswer === option.id ? 'success' : 'default'"-->
                                <!--        >-->
                                <!--          <el-icon><Check /></el-icon>-->
                                <!--        </el-button>-->
                                <!--      </el-tooltip>-->

                                <!--      <el-tooltip content="删除选项" placement="top">-->
                                <!--        <el-button-->
                                <!--            type="danger"-->
                                <!--            @click="removeOption(questionIndex, optionIndex)"-->
                                <!--            :disabled="question.options.length <= 2"-->
                                <!--        >-->
                                <!--          <el-icon><Delete /></el-icon>-->
                                <!--        </el-button>-->
                                <!--      </el-tooltip>-->
                                <!--    </el-button-group>-->
                                <!--  </div>-->
                                <!--</div>-->

                                <!-- 富文本编辑器_START -->
                                <div v-if="option.showRichEditor" class="option-rich-editor">
                                  <RichTextEditor
                                      v-model="option.richContent"
                                      :height="120"
                                      :minHeight="80"
                                      :fileSize="5"
                                      type="url"
                                      @update:modelValue="syncRichToSimple(questionIndex, optionIndex, $event)"
                                  />
                                  <div class="rich-editor-actions">
                                    <el-button size="small" @click="applyRichContent(questionIndex, optionIndex)">
                                      应用
                                    </el-button>
                                    <el-button size="small" @click="toggleRichEditor(questionIndex, optionIndex)">
                                      取消
                                    </el-button>
                                  </div>
                                </div>
                                <!-- 富文本编辑器_END -->

                              </div>

                              <!--添加选项_START-->
                              <el-button
                                  type="dashed"
                                  @click="addOption(questionIndex)"
                                  class="add-option-btn"
                                  :disabled="question.options.length >= 6"
                              >
                                <el-icon><Plus /></el-icon>
                                添加选项
                              </el-button>
                              <!--添加选项_END-->
                            </div>
                          </label>
                        </div>

                        <div v-if="!question.isEdit" class="options-container">
                          <div
                              v-for="(option, optionIndex) in question.options"
                              :key="optionIndex"
                              class="option-item"
                              :class="{ 'correct-option': question.answerIndex === optionIndex }"
                          >
                            <div class="option-header">
                              <div class="option-radio">
                                    <span>
                                      {{ String.fromCharCode(65 + optionIndex) }}.
                                    </span>
                              </div>
                              <div class="option-content-inline">
                                <span>{{option}}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div class="form-item">
                        <label class="form-label">Answer</label>
                        <div class="correct-answer-display">
                          <!--v-if="question.correctAnswer"-->
                          <el-tag
                              v-if="question.answerIndex >= 0"
                              type="success"
                              size="large"
                              class="answer-tag"
                          >
                            {{ getCorrectAnswerLabel(question) }}
                          </el-tag>
                          <el-tag v-else type="danger" size="large">
                            请设置正确答案
                          </el-tag>
                        </div>
                      </div>

                      <div class="form-item">
                        <div class="form-item-label">
                          <label class="form-label">Explanation(option)</label>
                        </div>
                        <el-row v-if="question.isEdit"  >
                          <el-col :span="24">
                            <RichTextEditor
                                v-model="question.explanation"
                                :height="120"
                                :minHeight="80"
                                :fileSize="5"
                                type="url"
                            />
                          </el-col>
                        </el-row>

                        <el-row v-if="!question.isEdit"><el-col :span="24">
                          <div class="preview-explanation-edit" v-if="question.explanation" v-html="question.explanation"></div>
                          <div v-else><el-empty description="No Data"/></div>
                        </el-col></el-row>
                      </div>

                      <div class="form-item">
                        <div class="form-item-label">
                          <label class="form-label">Intention(option)</label>
                        </div>
                        <el-row v-if="question.isEdit">
                          <el-col :span="24">
                            <RichTextEditor
                                v-model="question.comments"
                                :height="120"
                                :minHeight="80"
                                :fileSize="5"
                                type="url"
                            />
                          </el-col>
                        </el-row>

                        <el-row v-if="!question.isEdit"><el-col :span="24">
                          <div class="preview-explanation-edit" v-if="question.comments" v-html="question.comments"></div>
                          <div v-else><el-empty description="No Data"/></div>
                        </el-col></el-row>
                      </div>
                    </div>
                    <!--题目内容_END-->
                  </div>
                  <!--题目列表_END-->
                </div>
              </div>
              <!--题目_END-->
            </el-col>
          </el-row>
        </div>
        <!-- 滚动容器_END -->


      </div>
      <!--编辑题目_END-->

      <!-- 预览题目_START -->
      <div v-else class="preview-content">
        <div
            v-for="(question, index) in questions"
            :key="question.id"
            class="preview-question"
        >
          <el-row>{{ index + 1 }}. <span v-html="question.questionStem"></span></el-row>
          <div class="preview-options">
            <!--:class="{ 'preview-correct': question.correctAnswer === option.id }"-->
            <div
                v-for="(option, optionIndex) in question.options"
                :key="optionIndex"
                class="preview-option"
                :class="{ 'preview-correct': question.answerIndex === optionIndex }"
            >
              <span class="option-label">{{ String.fromCharCode(65 + optionIndex) }}.</span>
              <span v-html="option"></span>
              <span v-if="question.answerIndex === optionIndex" class="correct-mark">✓</span>
              <!--<span v-if="question.correctAnswer === option" class="correct-mark">✓</span>-->
            </div>
          </div>
          <div v-if="question.explanation" class="preview-explanation">
            <div><strong>Explanation:</strong></div>
            <span v-html="question.explanation"></span>
          </div>
          <div v-if="question.comments" class="preview-explanation">
            <div><strong>Intention:</strong></div>
            <div v-html="question.comments"></div>
          </div>
          <el-divider style="margin: 2vh 0 2vh 0" />
        </div>
      </div>
      <!-- 预览题目_END -->
    </div>
    <!--移动端_END-->

  </el-drawer>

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

import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Delete, Close, Check, View, Edit, ArrowUp, ArrowDown, Picture } from '@element-plus/icons-vue'
import RichTextEditor from '@/components/Editor/index.vue'
import useAIQuestionStore from "../../../store/modules/aiQuestion.js";
import {getAssignmentAiQuestions} from "../../../api/aiQuestion/AIQuestionController.js"; // 引入您的富文本组件


const initQuestionsValue = ref('')
const isOpenDrawer = ref(false)
const isShowEditQuestion = ref(false)
const isShowEditOptions = ref(false)
const isShowEditExplanation = ref(false)
const AIQuestionStore = useAIQuestionStore();
// 题目数据
const questions = ref([])

// 预览相关
const previewVisible = ref(false)
const AIQuestionQueryReq = ref({
  'id': '',
  'sourceArticleId': ''
});


// 生成唯一ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 创建新选项
const createNewOption = () => {
  return ''
  // return {
  //   id: generateId(),
  //   content: '',
  //   richContent: '',
  //   showRichEditor: false
  // }
}

// 创建新题目
const createNewQuestion = () => {
  return {
    questionStem: '',
    options: [
      createNewOption()
    ],
    answer: '',
    explanation: '',
    comments: '',
    answerIndex: '',
    isEdit: true
  }
}
// const createNewQuestion = () => {
//   return {
//     id: generateId(),
//     content: '',
//     options: [
//       createNewOption(),
//       createNewOption()
//     ],
//     correctAnswer: '',
//     explanation: ''
//   }
// }




// 初始化
const initQuestions = () => {
  // const sampleQuestions = [
  //   {
  //     id: 1,
  //     content: '以下哪个是JavaScript的数据类型？',
  //     options: [
  //       { id: 11, content: 'string' },
  //       { id: 12, content: 'integer' },
  //       { id: 13, content: 'float' },
  //       { id: 14, content: 'char' }
  //     ],
  //     correctAnswer: 11,
  //     explanation: 'JavaScript有string、number、boolean、object、undefined、null、symbol等数据类型，但没有integer、float、char这些具体的数值类型。',
  //     isEdit: false
  //   },
  //   {
  //     id: 3,
  //     content: 'Vue.js中用于双向数据绑定的指令是？',
  //     options: [
  //       { id: 21, content: 'v-bind' },
  //       { id: 22, content: 'v-model' },
  //       { id: 23, content: 'v-show' },
  //       { id: 24, content: 'v-if' }
  //     ],
  //     correctAnswer: 22,
  //     explanation: 'v-model指令用于在表单元素上创建双向数据绑定，是Vue.js中最常用的指令之一。',
  //     isEdit: false
  //   },
  //   {
  //     id: 5,
  //     content: 'CSS中哪个属性用于设置元素的显示类型？',
  //     options: [
  //       { id: 31, content: 'visibility' },
  //       { id: 32, content: 'display' },
  //       { id: 33, content: 'position' },
  //       { id: 34, content: 'float' }
  //     ],
  //     correctAnswer: 32,
  //     explanation: 'display属性用于设置元素的显示类型，如block、inline、flex、grid等。',
  //     isEdit: false
  //   },
  //   {
  //     id: 7,
  //     content: 'HTTP状态码200表示什么？',
  //     options: [
  //       { id: 41, content: '请求失败' },
  //       { id: 42, content: '服务器错误' },
  //       { id: 43, content: '请求成功' },
  //       { id: 44, content: '重定向' }
  //     ],
  //     correctAnswer: 43,
  //     explanation: 'HTTP状态码200表示请求成功，服务器已成功处理了请求。',
  //     isEdit: false
  //   },
  //   {
  //     id: 9,
  //     content: '以下哪个不是HTML5的新特性？',
  //     options: [
  //       { id: 51, content: 'Canvas' },
  //       { id: 52, content: 'Local Storage' },
  //       { id: 53, content: 'Web Workers' },
  //       { id: 54, content: 'Table标签' }
  //     ],
  //     correctAnswer: 54,
  //     explanation: 'Table标签在HTML的早期版本中就已经存在，不是HTML5的新特性。Canvas、Local Storage和Web Workers都是HTML5引入的新功能。',
  //     isEdit: false
  //   }
  // ];
  isShowEditQuestion.value = false
  initQuestionsValue.value = AIQuestionStore.aiQuestion
  AIQuestionQueryReq.value = {
    'id':initQuestionsValue.value.id,
    'sourceArticleId':initQuestionsValue.value.sourceArticleId
  };
  const sampleQuestions = AIQuestionStore.aiQuestion.questions
  questions.value = sampleQuestions.map(q => ({
    ...q,
    isEdit: q.isEdit ?? false, // 如果 isEdit 不存在，默认 false
    isShowEditQuestionBtn: true, // 如果 isEdit 不存在，默认 false
    answerIndex: q.options.indexOf(q.answer)
    // options: q.options.map(opt => ({ ...opt, richContent: '', showRichEditor: false }))
  }));
};

// 题目移动相关方法
// 题目上移
const moveQuestionUp = (questionIndex) => {
  if (questionIndex === 0) return // 第一题不能上移

  const temp = questions.value[questionIndex]
  questions.value[questionIndex] = questions.value[questionIndex - 1]
  questions.value[questionIndex - 1] = temp

  ElMessage.success(`题目已上移到第${questionIndex}位`)

  // 自动保存
  setTimeout(() => {
    try {
      localStorage.setItem('questions', JSON.stringify(questions.value))
    } catch (error) {
      console.warn('无法自动保存题目顺序:', error)
    }
  }, 300)
}

// 题目下移
const moveQuestionDown = (questionIndex) => {
  if (questionIndex === questions.value.length - 1) return // 最后一题不能下移

  const temp = questions.value[questionIndex]
  questions.value[questionIndex] = questions.value[questionIndex + 1]
  questions.value[questionIndex + 1] = temp

  ElMessage.success(`题目已下移到第${questionIndex + 2}位`)

  // 自动保存
  setTimeout(() => {
    try {
      localStorage.setItem('questions', JSON.stringify(questions.value))
    } catch (error) {
      console.warn('无法自动保存题目顺序:', error)
    }
  }, 300)
}







// 编辑题目事件
const handleShowEditQuestion = () => {
  isShowEditQuestion.value = true
}

// 添加题目
const addQuestion = () => {
  const newQuestion = createNewQuestion()
  // newQuestion.correctAnswer = newQuestion.options[0].id
  questions.value.push(newQuestion)
  isShowEditQuestion.value = true
  // 滚动到新题目
  setTimeout(() => {
    const questionCards = document.querySelectorAll('.question-card')
    const lastCard = questionCards[questionCards.length - 1]
    if (lastCard) {
      lastCard.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
}
// const addQuestion = () => {
//   const newQuestion = createNewQuestion()
//   newQuestion.correctAnswer = newQuestion.options[0].id
//   questions.value.push(newQuestion)
//
//   // 滚动到新题目
//   setTimeout(() => {
//     const questionCards = document.querySelectorAll('.question-card')
//     const lastCard = questionCards[questionCards.length - 1]
//     if (lastCard) {
//       lastCard.scrollIntoView({ behavior: 'smooth', block: 'start' })
//     }
//   }, 100)
// }

// 编辑题目
const editQuestion = (index) => {
  questions.value[index].isEdit = true
  questions.value[index].isShowEditQuestionBtn = false
}

// 保存单个题目
const saveQuestionByOne = (index) => {
  // isShowEditQuestionBtn.value = true
  let answerIndexValue = questions.value[index].answerIndex
  questions.value[index].answer = questions.value[index].options[answerIndexValue]
  questions.value[index].isEdit = false
  questions.value[index].isShowEditQuestionBtn = true
}
// 删除题目
const removeQuestion = async (index) => {
  if (questions.value.length <= 1) {
    ElMessage.warning('至少需要保留一道题目')
    return
  }

  try {
    await ElMessageBox.confirm('确定要删除这道题目吗？', '确认删除', {
      type: 'warning'
    })
    questions.value.splice(index, 1)
    ElMessage.success('题目删除成功')
  } catch {
    // 用户取消删除
  }
}

// 添加选项
const addOption = (questionIndex) => {
  if (questions.value[questionIndex].options.length >= 6) {
    ElMessage.warning('每题最多支持6个选项')
    return
  }

  questions.value[questionIndex].options.push(createNewOption())
}

// 在指定位置后添加选项
const addOptionAfter = (questionIndex, optionIndex) => {
  if (questions.value[questionIndex].options.length >= 6) {
    ElMessage.warning('每题最多支持6个选项')
    return
  }

  questions.value[questionIndex].options.splice(optionIndex + 1, 0, createNewOption())
}

// 选项上移
const moveOptionUp = (questionIndex, optionIndex) => {
  if (optionIndex === 0) return

  const question = questions.value[questionIndex]
  const options = question.options
  const temp = options[optionIndex]
  options[optionIndex] = options[optionIndex - 1]
  options[optionIndex - 1] = temp
}

// 选项下移
const moveOptionDown = (questionIndex, optionIndex) => {
  const question = questions.value[questionIndex]
  if (optionIndex === question.options.length - 1) return

  const options = question.options
  const temp = options[optionIndex]
  options[optionIndex] = options[optionIndex + 1]
  options[optionIndex + 1] = temp
}


// 更新选项内容
const updateOptionContent = (questionIndex, optionIndex, value) => {
  questions.value[questionIndex].options[optionIndex].content = value
}

// 删除选项
const removeOption = async (questionIndex, optionIndex) => {
  const question = questions.value[questionIndex]
  if (question.options.length <= 2) {
    ElMessage.warning('每题至少需要2个选项')
    return
  }

  const optionToRemove = question.options[optionIndex]

  try {
    await ElMessageBox.confirm('确定要删除这个选项吗？', '确认删除', {
      type: 'warning'
    })

    // 如果删除的是正确答案，需要重新设置正确答案
    if (question.correctAnswer === optionToRemove.id) {
      const remainingOptions = question.options.filter(opt => opt.id !== optionToRemove.id)
      if (remainingOptions.length > 0) {
        question.correctAnswer = remainingOptions[0].id
      }
    }

    question.options.splice(optionIndex, 1)
    ElMessage.success('选项删除成功')
  } catch {
    // 用户取消删除
  }
}

// 获取正确答案标签
const getCorrectAnswerLabel = (question) => {
  const correctOption = question.options.find(opt => opt.id === question.correctAnswer)
  // if (correctOption) {
  //   const optionIndex = question.options.findIndex(opt => opt.id === question.correctAnswer)
  //   return `选项${String.fromCharCode(65 + optionIndex)}`
  // }
  if (question.answerIndex >= 0) {
    return `选项${String.fromCharCode(65 + question.answerIndex)}`
  }
  return '未设置'
}

// 设置正确答案
const setCorrectAnswer = (questionIndex, optionId) => {
  questions.value[questionIndex].answerIndex = optionId
}

// 保存题目
const saveQuestions = () => {
  // 验证题目完整性
  // for (let i = 0; i < questions.value.length; i++) {
  //   const question = questions.value[i]
  //
  //   if (!question.questionStem.trim()) {
  //     ElMessage.error(`第${i + 1}题的题目内容不能为空`)
  //     return
  //   }
  //
  //   const validOptions = question.options.filter(opt => opt.trim())
  //   if (validOptions.length < 2) {
  //     ElMessage.error(`第${i + 1}题至少需要2个有效选项`)
  //     return
  //   }
  //
  //   if (!question.correctAnswer) {
  //     ElMessage.error(`请为第${i + 1}题设置正确答案`)
  //     return
  //   }
  //
  //   // 验证正确答案是否还存在于选项中
  //   const correctOptionExists = question.options.find(opt => opt.id === question.correctAnswer)
  //   if (!correctOptionExists) {
  //     ElMessage.error(`第${i + 1}题的正确答案选项已被删除，请重新设置`)
  //     return
  //   }
  // }

  // 添加题目顺序信息
  const questionsWithOrder = questions.value.map((question, index) => ({
    ...question,
    order: index + 1
  }))
  isShowEditQuestion.value = false
  // 保存到本地存储（演示用）
  // try {
  //   localStorage.setItem('quiz_questions', JSON.stringify(questionsWithOrder))
  //   localStorage.setItem('quiz_questions_backup', JSON.stringify({
  //     questions: questionsWithOrder,
  //     savedAt: new Date().toISOString(),
  //     totalQuestions: questionsWithOrder.length
  //   }))
  // } catch (error) {
  //   console.warn('无法保存到本地存储:', error)
  // }

  const excludeKeys = ['isEdit', 'isShowEditQuestionBtn', 'answerIndex', 'order'];
  const filteredQuestions = questionsWithOrder.map(question =>
      Object.fromEntries(
          Object.entries(question).filter(([key]) => !excludeKeys.includes(key))
      )
  );
  initQuestionsValue.value.questions = filteredQuestions
  AIQuestionStore.setAIQuestion(initQuestionsValue.value)
  isShowEditQuestion.value = false
  ElMessage.success(`题目保存成功~`)
}

// 预览题目
const previewQuestions = () => {
  if (questions.value.length === 0) {
    ElMessage.warning('没有题目可以预览')
    return
  }
  previewVisible.value = true
}

// 清除保存的数据
const clearSavedData = () => {
  ElMessageBox.confirm(
      '确定要清除所有保存的题目数据吗？此操作不可恢复。',
      '确认清除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
  ).then(() => {
    try {
      getAssignmentAiQuestions(AIQuestionQueryReq.value).then(res => {
        if (res.code === 200) {
          AIQuestionStore.setAIQuestion(res.data)
          initQuestions()
          ElMessage.success('已重置为默认题目')
        }
      })
    } catch (error) {
      ElMessage.error('清除数据失败')
      console.error('清除数据失败:', error)
    }
  }).catch(() => {
    // 用户取消操作
  })
}

// 关闭预览
const closePreview = () => {
  previewVisible.value = false
}

// 加载保存的题目数据
const loadSavedQuestions = () => {
  try {
    const savedQuestions = localStorage.getItem('quiz_questions')
    const savedOrder = localStorage.getItem('quiz_questions_order')

    if (savedQuestions) {
      const parsedQuestions = JSON.parse(savedQuestions)
      if (Array.isArray(parsedQuestions) && parsedQuestions.length > 0) {
        // 按照保存的顺序排序
        if (savedOrder) {
          const orderMap = JSON.parse(savedOrder)
          const orderDict = {}
          orderMap.forEach(item => {
            orderDict[item.id] = item.order
          })

          parsedQuestions.sort((a, b) => {
            const orderA = orderDict[a.id] || 999
            const orderB = orderDict[b.id] || 999
            return orderA - orderB
          })
        }

        questions.value = parsedQuestions
        ElMessage.success(`已加载 ${parsedQuestions.length} 道保存的题目`)
        return true
      }
    }
  } catch (error) {
    console.warn('加载保存的题目失败:', error)
  }
  return false
}

// 组件挂载和卸载时的处理
onMounted(() => {


  // 尝试加载保存的题目
  const loaded = loadSavedQuestions()
  if (!loaded && questions.value.length === 0) {
    // 如果没有保存的题目，创建一个默认题目
    addQuestion()
  }
})

onUnmounted(() => {
  // 组件卸载时的清理工作
})


// function openDraw(isOpenDraw,questionListValue) {
function openDraw(isOpenDraw) {
  isOpenDrawer.value = isOpenDraw
  initQuestions()
}

defineExpose({
  openDraw
})
</script>

<style lang="scss" scoped>
:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0 4px;
  font-size: 20px;
  @media (max-width: 992px) {
    font-size: 18px;
  }

  @media (max-width: 768px) {
    padding: 0;
    font-size: 14px;
  }
}

.quiz-editor-container {
  position: relative;
  height: 100vh; // 设置容器高度为视口高度
  margin: 0 auto;
  padding: 0;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
}

.form-item-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  @media (max-width: 992px) {

  }

  @media (max-width: 768px) {
    font-size: 14px;
  }
}

//.header {
//  //position: sticky; // 使用sticky定位固定头部
//  //top: 0;
//  //z-index: 1000; // 确保头部在最上层
//  display: flex;
//  justify-content: space-between;
//  align-items: center;
//  //padding: 0 10px 10px 10px;
//  background: white;
//  //border-radius: 0 0 8px 8px; // 只保留底部圆角
//  //box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
//  //flex-shrink: 0; // 防止头部被压缩
//}

.header h2 {
  margin: 0;
  color: #303133;
}

.header-actions {
  display: flex;
  gap: 12px;
}

// 新增：滚动内容区域
.scroll-content {
  //flex: 1; // 占据剩余空间
  //overflow-y: auto; // 启用垂直滚动
  //overflow-x: hidden; // 隐藏水平滚动
  //padding: 20px 0 20px 0;
  background: #f5f7fa; // 确保背景色一致
  position: relative;
  z-index: 1; // 确保滚动内容在头部下方

  // 自定义滚动条样式
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;

    &:hover {
      background: #a8a8a8;
    }
  }
}

.questions-list {
  space-y: 20px;
}

/* 题目容器样式 */
.question-wrapper {
  position: relative;
  margin-bottom: 20px; // 确保题目之间有间距
}

/* 分割线样式 */
.question-divider {
  position: relative;
  margin: 30px 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.divider-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #e4e7ed 20%, #e4e7ed 80%, transparent);
  transform: translateY(-50%);
}



/* 题目卡片样式 */
.question-card {
  background: white;
  border-radius: 12px;
  padding: 20px 0 0 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e4e7ed;
  transition: all 0.3s ease;
  @media (max-width: 992px) {

  }

  @media (max-width: 768px) {
    padding: 4px 0 0 0;
  }
}



// 其他样式保持不变
.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.question-number {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.question-actions {
  display: flex;
  gap: 8px;
}

.form-item {
  margin-bottom: 20px;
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

.option-toolbar {
  flex-shrink: 0;
}

.option-rich-editor {
  margin-top: 12px;
  border-top: 1px solid #e4e7ed;
  padding-top: 12px;
}

.rich-editor-actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
  justify-content: flex-end;
}

.add-option-btn {
  width: 100%;
  border-style: dashed;
  background: transparent;
  color: #606266;

  &:hover {
    border-color: #409eff;
    color: #409eff;
  }
}

.correct-answer-display {
  display: flex;
  align-items: center;
  gap: 10px;
}

.answer-tag {
  font-size: 14px;
  padding: 8px 12px;
}





/* 预览样式 */
.preview-content {
  //max-height: 70vh;
  //overflow-y: auto;
  //padding: 0 20px 0 20px;
}

.preview-question {
  background-color: #FFFFFF;
  //margin-bottom: 30px;
  //padding-bottom: 20px;
  border-bottom: 1px solid #ebeef5;
}

.preview-question:last-child {
  border-bottom: none;
}

.preview-options {
  margin-top: 16px;
  margin-bottom: 16px;
}

.preview-option {
  padding: 12px 16px;
  margin-bottom: 8px;
  border-radius: 6px;
  background-color: #f5f7fa;
  display: flex;
  align-items: center;
  position: relative;
}

.preview-correct {
  background-color: #f0f9eb;
  border: 1px solid #67c23a;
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

.preview-explanation {
  margin-top: 16px;
  padding: 16px;
  background-color: #fdf6ec;
  border-radius: 6px;
  //color: #e6a23c;
}

.preview-explanation-edit {
  padding: 16px 4px 16px 4px;
  background-color: #fdf6ec;
  border-radius: 6px;
  //color: #e6a23c;
}

.title_label {
  margin-left: 4px;
}
</style>

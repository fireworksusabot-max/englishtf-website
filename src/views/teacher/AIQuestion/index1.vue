<template>
  <div class="quiz-editor-container">
    <div class="header">
      <h2>单选题编辑器</h2>
      <div class="header-actions">
        <el-button type="primary" @click="addQuestion">
          <el-icon><Plus /></el-icon>
          添加题目
        </el-button>
        <el-button type="success" @click="saveQuestions">
          <el-icon><Check /></el-icon>
          保存题目
        </el-button>
        <el-button @click="previewQuestions">
          <el-icon><View /></el-icon>
          预览
        </el-button>
        <el-button type="warning" @click="clearSavedData" plain>
          <el-icon><Delete /></el-icon>
          清除数据
        </el-button>
      </div>
    </div>

    <div class="questions-list">
      <div
          v-for="(question, questionIndex) in questions"
          :key="question.id"
          class="question-wrapper"
      >
        <!-- 分割线和拖拽手柄 -->
        <div
            v-if="questionIndex > 0"
            class="question-divider"
            :class="{ 'divider-dragging': dragState.isDragging && dragState.dragIndex === questionIndex }"
        >
          <div class="divider-line"></div>
          <div
              class="drag-handle"
              @mousedown="startDrag($event, questionIndex)"
              @touchstart="startDrag($event, questionIndex)"
              :class="{ 'handle-active': dragState.isDragging && dragState.dragIndex === questionIndex }"
          >
            <el-icon class="drag-icon"><Menu /></el-icon>
            <span class="drag-text">长按拖拽移动</span>
          </div>
        </div>

        <div
            class="question-card"
            :class="{
            'card-dragging': dragState.isDragging && dragState.dragIndex === questionIndex,
            'card-drag-over': dragState.dragOverIndex === questionIndex && dragState.dragIndex !== questionIndex
          }"
            :data-question-index="questionIndex"
        >
          <div class="question-header">
            <!--<span class="question-number">题目 {{ questionIndex + 1 }}</span>-->
            <span class="question-number">题目 {{ question.id }}</span>
            <div class="question-actions">
              <el-button
                  type="danger"
                  size="small"
                  @click="removeQuestion(questionIndex)"
                  :disabled="questions.length <= 1"
              >
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </div>

          <div class="question-content">
            <div class="form-item">
              <label class="form-label">题目内容</label>
              <RichTextEditor
                  v-model="question.content"
                  :height="120"
                  :minHeight="80"
                  :fileSize="5"
                  type="url"
              />
            </div>

            <div class="form-item">
              <label class="form-label">选项设置</label>
              <div class="options-container">
                <div
                    v-for="(option, optionIndex) in question.options"
                    :key="option.id"
                    class="option-item"
                    :class="{ 'correct-option': question.correctAnswer === option.id }"
                >
                  <div class="option-header">
                    <div class="option-radio">
                      <el-radio
                          :model-value="question.correctAnswer"
                          :value="option.id"
                          @change="setCorrectAnswer(questionIndex, option.id)"
                      >
                        {{ String.fromCharCode(65 + optionIndex) }}.
                      </el-radio>
                    </div>
                    <div class="option-content-inline">
                      <el-input
                          v-model="option.content"
                          placeholder="请输入选项内容"
                          class="option-input"
                          @input="updateOptionContent(questionIndex, optionIndex, $event)"
                      />
                    </div>
                    <div class="option-toolbar">
                      <el-button-group size="small">
                        <el-tooltip content="富文本编辑" placement="top">
                          <el-button
                              @click="toggleRichEditor(questionIndex, optionIndex)"
                              :type="option.showRichEditor ? 'primary' : 'default'"
                          >
                            <el-icon><Edit /></el-icon>
                          </el-button>
                        </el-tooltip>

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

                        <el-tooltip content="插入图片" placement="top">
                          <el-button @click="insertImage(questionIndex, optionIndex)">
                            <el-icon><Picture /></el-icon>
                          </el-button>
                        </el-tooltip>

                        <el-tooltip content="设为正确答案" placement="top">
                          <el-button
                              @click="setCorrectAnswer(questionIndex, option.id)"
                              :type="question.correctAnswer === option.id ? 'success' : 'default'"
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
            </div>

            <div class="form-item">
              <label class="form-label">正确答案</label>
              <div class="correct-answer-display">
                <el-tag
                    v-if="question.correctAnswer"
                    type="success"
                    size="large"
                    class="answer-tag"
                >
                  正确答案：{{ getCorrectAnswerLabel(question) }}
                </el-tag>
                <el-tag v-else type="danger" size="large">
                  请设置正确答案
                </el-tag>
              </div>
            </div>

            <div class="form-item">
              <label class="form-label">解析（可选）</label>
              <RichTextEditor
                  v-model="question.explanation"
                  :height="100"
                  :minHeight="60"
                  :fileSize="5"
                  type="url"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 拖拽提示遮罩 -->
    <div v-if="dragState.isDragging" class="drag-overlay">
      <div class="drag-hint">
        <el-icon class="drag-hint-icon"><Sort /></el-icon>
        <div class="drag-hint-content">
          <div class="drag-hint-title">正在移动题目 {{ dragState.dragIndex + 1 }}</div>
          <div class="drag-hint-subtitle">
            <span v-if="dragState.dragOverIndex !== -1">
              将插入到第 {{ dragState.dragOverIndex + 1 }} 位
            </span>
            <span v-else>
              拖拽到目标位置后松开
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 预览对话框 -->
    <el-dialog
        v-model="previewVisible"
        title="题目预览"
        width="60%"
        :before-close="closePreview"
    >
      <div class="preview-content">
        <div
            v-for="(question, index) in questions"
            :key="question.id"
            class="preview-question"
        >
          <h3>{{ index + 1 }}. <span v-html="question.content"></span></h3>
          <div class="preview-options">
            <div
                v-for="(option, optionIndex) in question.options"
                :key="option.id"
                class="preview-option"
                :class="{ 'preview-correct': question.correctAnswer === option.id }"
            >
              <span class="option-label">{{ String.fromCharCode(65 + optionIndex) }}.</span>
              <span v-html="option.content"></span>
              <span v-if="question.correctAnswer === option.id" class="correct-mark">✓</span>
            </div>
          </div>
          <div v-if="question.explanation" class="preview-explanation">
            <strong>解析：</strong>
            <span v-html="question.explanation"></span>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="closePreview">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Delete, Close, Check, View, Edit, ArrowUp, ArrowDown, Picture, Menu, Sort } from '@element-plus/icons-vue'
import RichTextEditor from '@/components/Editor/index.vue' // 引入您的富文本组件

// 题目数据
const questions = ref([])

// 预览相关
const previewVisible = ref(false)

// 拖拽状态
const dragState = reactive({
  isDragging: false,
  dragIndex: -1,
  dragOverIndex: -1,
  insertPosition: 'after', // 'before' 或 'after'
  startY: 0,
  currentY: 0,
  dragTimer: null,
  longPressDelay: 500, // 长按延迟时间（毫秒）
  dragElement: null, // 拖拽的DOM元素
  dragOffset: { x: 0, y: 0 }, // 拖拽偏移量
})

// 生成唯一ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 创建新选项
const createNewOption = () => {
  return {
    id: generateId(),
    content: '',
    richContent: '',
    showRichEditor: false
  }
}

// 创建新题目
const createNewQuestion = () => {
  return {
    id: generateId(),
    content: '',
    options: [
      createNewOption(),
      createNewOption()
    ],
    correctAnswer: '',
    explanation: ''
  }
}

// 初始化
const initQuestions = () => {
  const sampleQuestions = [
    {
      id: 1,
      content: '以下哪个是JavaScript的数据类型？',
      options: [
        { id: 11, content: 'string' },
        { id: 12, content: 'integer' },
        { id: 13, content: 'float' },
        { id: 14, content: 'char' }
      ],
      correctAnswer: 11,
      explanation: 'JavaScript有string、number、boolean、object、undefined、null、symbol等数据类型，但没有integer、float、char这些具体的数值类型。'
    },
    {
      id: 3,
      content: 'Vue.js中用于双向数据绑定的指令是？',
      options: [
        { id: 21, content: 'v-bind' },
        { id: 22, content: 'v-model' },
        { id: 23, content: 'v-show' },
        { id: 24, content: 'v-if' }
      ],
      correctAnswer: 22,
      explanation: 'v-model指令用于在表单元素上创建双向数据绑定，是Vue.js中最常用的指令之一。'
    },
    {
      id: 5,
      content: 'CSS中哪个属性用于设置元素的显示类型？',
      options: [
        { id: 31, content: 'visibility' },
        { id: 32, content: 'display' },
        { id: 33, content: 'position' },
        { id: 34, content: 'float' }
      ],
      correctAnswer: 32,
      explanation: 'display属性用于设置元素的显示类型，如block、inline、flex、grid等。'
    },
    {
      id: 7,
      content: 'HTTP状态码200表示什么？',
      options: [
        { id: 41, content: '请求失败' },
        { id: 42, content: '服务器错误' },
        { id: 43, content: '请求成功' },
        { id: 44, content: '重定向' }
      ],
      correctAnswer: 43,
      explanation: 'HTTP状态码200表示请求成功，服务器已成功处理了请求。'
    },
    {
      id: 9,
      content: '以下哪个不是HTML5的新特性？',
      options: [
        { id: 51, content: 'Canvas' },
        { id: 52, content: 'Local Storage' },
        { id: 53, content: 'Web Workers' },
        { id: 54, content: 'Table标签' }
      ],
      correctAnswer: 54,
      explanation: 'Table标签在HTML的早期版本中就已经存在，不是HTML5的新特性。Canvas、Local Storage和Web Workers都是HTML5引入的新功能。'
    }
  ];
  questions.value = sampleQuestions.map(q => ({
    ...q,
    options: q.options.map(opt => ({ ...opt, richContent: '', showRichEditor: false }))
  }));
};

// 拖拽相关方法
const startDrag = (event, questionIndex) => {
  if (questionIndex === 0) return // 第一题不能拖拽

  // 阻止默认行为
  event.preventDefault()

  const clientY = event.touches ? event.touches[0].clientY : event.clientY
  const clientX = event.touches ? event.touches[0].clientX : event.clientX

  dragState.startY = clientY
  dragState.currentY = clientY
  dragState.dragIndex = questionIndex

  // 获取拖拽元素
  const dragElement = event.target.closest('.question-wrapper')
  if (dragElement) {
    dragState.dragElement = dragElement
    const rect = dragElement.getBoundingClientRect()
    dragState.dragOffset = {
      x: clientX - rect.left,
      y: clientY - rect.top
    }
  }

  // 清除之前的定时器，防止多次触发
  if (dragState.dragTimer) {
    clearTimeout(dragState.dragTimer)
    dragState.dragTimer = null
  }

  // 设置长按定时器
  dragState.dragTimer = setTimeout(() => {
    dragState.isDragging = true
    document.body.style.userSelect = 'none'

    // 添加拖拽样式
    if (dragState.dragElement) {
      dragState.dragElement.classList.add('dragging-element')
    }

    // 添加全局事件监听
    if (event.touches) {
      document.addEventListener('touchmove', handleDragMove, { passive: false })
      document.addEventListener('touchend', handleDragEnd)
    } else {
      document.addEventListener('mousemove', handleDragMove)
      document.addEventListener('mouseup', handleDragEnd)
    }

    ElMessage.info('拖拽模式已激活，移动到目标位置后松开')
  }, dragState.longPressDelay)

  // 添加临时事件监听器来处理长按取消（只在松开时取消，不在移动时取消）
  const cancelLongPress = () => {
    if (dragState.dragTimer) {
      clearTimeout(dragState.dragTimer)
      dragState.dragTimer = null
    }
    document.removeEventListener('mouseup', cancelLongPress)
    document.removeEventListener('touchend', cancelLongPress)
  }

  if (event.touches) {
    document.addEventListener('touchend', cancelLongPress, { once: true })
  } else {
    document.addEventListener('mouseup', cancelLongPress, { once: true })
  }
}

const handleDragMove = (event) => {
  if (!dragState.isDragging) return

  event.preventDefault()

  const clientY = event.touches ? event.touches[0].clientY : event.clientY
  dragState.currentY = clientY

  // 更新拖拽元素位置
  if (dragState.dragElement) {
    const deltaY = clientY - dragState.startY
    dragState.dragElement.style.transform = `translateY(${deltaY}px)`
  }

  // 查找目标位置
  const questionWrappers = document.querySelectorAll('.question-wrapper')
  let targetIndex = -1
  let insertPosition = 'after'

  questionWrappers.forEach((wrapper, index) => {
    if (index === dragState.dragIndex) return

    const rect = wrapper.getBoundingClientRect()
    const quarterHeight = rect.height / 4
    const topQuarter = rect.top + quarterHeight
    const bottomQuarter = rect.bottom - quarterHeight

    if (clientY >= rect.top && clientY <= rect.bottom) {
      targetIndex = index

      // 根据鼠标位置决定插入位置
      if (clientY < topQuarter) {
        insertPosition = 'before'
      } else if (clientY > bottomQuarter) {
        insertPosition = 'after'
      } else {
        // 在中间区域，根据相对位置决定
        insertPosition = clientY < (rect.top + rect.bottom) / 2 ? 'before' : 'after'
      }
    }
  })

  // 如果没有找到目标，根据位置决定插入到开头或结尾
  if (targetIndex === -1) {
    const firstWrapper = questionWrappers[0]
    const lastWrapper = questionWrappers[questionWrappers.length - 1]

    if (firstWrapper && clientY < firstWrapper.getBoundingClientRect().top) {
      targetIndex = 0
      insertPosition = 'before'
    } else if (lastWrapper && clientY > lastWrapper.getBoundingClientRect().bottom) {
      targetIndex = questionWrappers.length - 1
      insertPosition = 'after'
    }
  }

  // 计算实际的插入索引
  let actualInsertIndex = -1
  if (targetIndex !== -1) {
    if (insertPosition === 'before') {
      actualInsertIndex = targetIndex
    } else {
      actualInsertIndex = targetIndex + 1
    }

    // 如果拖拽的元素在目标位置之前，需要调整索引
    if (dragState.dragIndex < actualInsertIndex) {
      actualInsertIndex--
    }
  }

  dragState.dragOverIndex = actualInsertIndex
  dragState.insertPosition = insertPosition

  // 更新插入指示器
  updateInsertIndicator(targetIndex, insertPosition)
}

const handleDragEnd = () => {
  if (!dragState.isDragging) return

  // 清理定时器
  if (dragState.dragTimer) {
    clearTimeout(dragState.dragTimer)
    dragState.dragTimer = null
  }

  // 调试输出拖拽索引和当前题目顺序
  console.log('拖拽结束 from', dragState.dragIndex, 'to', dragState.dragOverIndex)
  console.log('拖拽前 questions:', questions.value.map(q => q.content))

  // 执行移动操作
  if (dragState.dragOverIndex !== -1 && dragState.dragOverIndex !== dragState.dragIndex) {
    moveQuestion(dragState.dragIndex, dragState.dragOverIndex)
    // 强制刷新 questions 数组，确保视图更新
    questions.value = questions.value.slice()
    ElMessage.success(`题目已移动到第${dragState.dragOverIndex + 1}位`)
    // 移动后输出题目顺序
    console.log('拖拽后 questions:', questions.value.map(q => q.content))
  }

  // 清理拖拽样式
  if (dragState.dragElement) {
    dragState.dragElement.style.transform = ''
    dragState.dragElement.classList.remove('dragging-element')
    dragState.dragElement = null
  }

  // 清理插入指示器
  clearInsertIndicator()

  // 重置拖拽状态
  dragState.isDragging = false
  dragState.dragIndex = -1
  dragState.dragOverIndex = -1
  dragState.insertPosition = 'after'
  document.body.style.userSelect = ''

  // 移除全局事件监听
  document.removeEventListener('mousemove', handleDragMove)
  document.removeEventListener('mouseup', handleDragEnd)
  document.removeEventListener('touchmove', handleDragMove)
  document.removeEventListener('touchend', handleDragEnd)
}

// 更新插入指示器
const updateInsertIndicator = (targetIndex, insertPosition) => {
  // 清除之前的指示器
  clearInsertIndicator()

  if (targetIndex === -1) return

  const questionWrappers = document.querySelectorAll('.question-wrapper')
  const targetWrapper = questionWrappers[targetIndex]

  if (targetWrapper) {
    const indicator = document.createElement('div')
    indicator.className = 'drag-insert-indicator'
    indicator.style.cssText = `
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #409eff, #67c23a);
      border-radius: 2px;
      z-index: 1000;
      box-shadow: 0 0 8px rgba(64, 158, 255, 0.6);
      animation: pulse 1s infinite;
    `

    if (insertPosition === 'before') {
      indicator.style.top = '-2px'
      targetWrapper.style.position = 'relative'
      targetWrapper.appendChild(indicator)
    } else {
      indicator.style.bottom = '-2px'
      targetWrapper.style.position = 'relative'
      targetWrapper.appendChild(indicator)
    }
  }
}

// 清除插入指示器
const clearInsertIndicator = () => {
  const indicators = document.querySelectorAll('.drag-insert-indicator')
  indicators.forEach(indicator => indicator.remove())
}

// 移动题目
const moveQuestion = (fromIndex, toIndex) => {
  if (fromIndex === toIndex) return;
  const moved = questions.value.splice(fromIndex, 1)[0];
  questions.value.splice(toIndex, 0, moved);
  // 强制深拷贝刷新
  questions.value = JSON.parse(JSON.stringify(questions.value));
  // 拖拽后强制视图刷新
  nextTick(() => {
    console.log('nextTick刷新');
  });
  setTimeout(() => {
    try {
      localStorage.setItem('questions', JSON.stringify(questions.value));
    } catch (error) {
      console.warn('无法自动保存题目顺序:', error);
    }
  }, 300);
}

// 添加题目
const addQuestion = () => {
  const newQuestion = createNewQuestion()
  newQuestion.correctAnswer = newQuestion.options[0].id
  questions.value.push(newQuestion)

  // 滚动到新题目
  setTimeout(() => {
    const questionCards = document.querySelectorAll('.question-card')
    const lastCard = questionCards[questionCards.length - 1]
    if (lastCard) {
      lastCard.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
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

// 切换富文本编辑器
const toggleRichEditor = (questionIndex, optionIndex) => {
  const option = questions.value[questionIndex].options[optionIndex]
  option.showRichEditor = !option.showRichEditor

  if (option.showRichEditor) {
    // 打开富文本编辑器时，将简单文本内容复制到富文本内容
    option.richContent = option.content
  }
}

// 应用富文本内容
const applyRichContent = (questionIndex, optionIndex) => {
  const option = questions.value[questionIndex].options[optionIndex]
  option.content = option.richContent
  option.showRichEditor = false
  ElMessage.success('富文本内容已应用')
}

// 同步富文本到简单文本
const syncRichToSimple = (questionIndex, optionIndex, value) => {
  const option = questions.value[questionIndex].options[optionIndex]
  option.richContent = value
}

// 更新选项内容
const updateOptionContent = (questionIndex, optionIndex, value) => {
  questions.value[questionIndex].options[optionIndex].content = value
}

// 插入图片（示例功能）
const insertImage = (questionIndex, optionIndex) => {
  ElMessage.info('图片插入功能需要结合具体的图片上传逻辑实现')
  // 这里可以实现图片插入逻辑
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
  if (correctOption) {
    const optionIndex = question.options.findIndex(opt => opt.id === question.correctAnswer)
    return `选项${String.fromCharCode(65 + optionIndex)}`
  }
  return '未设置'
}

// 设置正确答案
const setCorrectAnswer = (questionIndex, optionId) => {
  questions.value[questionIndex].correctAnswer = optionId
}

// 保存题目
const saveQuestions = () => {
  // 验证题目完整性
  for (let i = 0; i < questions.value.length; i++) {
    const question = questions.value[i]

    if (!question.content.trim()) {
      ElMessage.error(`第${i + 1}题的题目内容不能为空`)
      return
    }

    const validOptions = question.options.filter(opt => opt.content.trim())
    if (validOptions.length < 2) {
      ElMessage.error(`第${i + 1}题至少需要2个有效选项`)
      return
    }

    if (!question.correctAnswer) {
      ElMessage.error(`请为第${i + 1}题设置正确答案`)
      return
    }

    // 验证正确答案是否还存在于选项中
    const correctOptionExists = question.options.find(opt => opt.id === question.correctAnswer)
    if (!correctOptionExists) {
      ElMessage.error(`第${i + 1}题的正确答案选项已被删除，请重新设置`)
      return
    }
  }

  // 添加题目顺序信息
  const questionsWithOrder = questions.value.map((question, index) => ({
    ...question,
    order: index + 1
  }))

  // 保存到本地存储（演示用）
  try {
    localStorage.setItem('quiz_questions', JSON.stringify(questionsWithOrder))
    localStorage.setItem('quiz_questions_backup', JSON.stringify({
      questions: questionsWithOrder,
      savedAt: new Date().toISOString(),
      totalQuestions: questionsWithOrder.length
    }))
  } catch (error) {
    console.warn('无法保存到本地存储:', error)
  }

  // 这里可以调用API保存数据
  console.log('保存的题目数据：', questionsWithOrder)
  ElMessage.success(`题目保存成功！共${questionsWithOrder.length}道题目，顺序已更新`)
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
      localStorage.removeItem('quiz_questions')
      localStorage.removeItem('quiz_questions_order')
      localStorage.removeItem('quiz_questions_backup')

      // 重置为默认状态
      questions.value = []
      addQuestion()

      ElMessage.success('已清除所有保存的数据')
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
  // 防止页面滚动时的误触
  document.addEventListener('touchmove', (e) => {
    if (dragState.isDragging) {
      e.preventDefault()
    }
  }, { passive: false })

  // 尝试加载保存的题目
  const loaded = loadSavedQuestions()
  if (!loaded && questions.value.length === 0) {
    // 如果没有保存的题目，创建一个默认题目
    addQuestion()
  }
})

onUnmounted(() => {
  // 清理可能残留的事件监听器
  document.removeEventListener('mousemove', handleDragMove)
  document.removeEventListener('mouseup', handleDragEnd)
  document.removeEventListener('touchmove', handleDragMove)
  document.removeEventListener('touchend', handleDragEnd)

  if (dragState.dragTimer) {
    clearTimeout(dragState.dragTimer)
  }
})

// 初始化
initQuestions()
</script>

<style lang="scss" scoped>
.quiz-editor-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header h2 {
  margin: 0;
  color: #303133;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.questions-list {
  space-y: 20px;
}

/* 题目容器样式 */
.question-wrapper {
  position: relative;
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

.divider-dragging .divider-line {
  background: linear-gradient(90deg, transparent, #409eff 20%, #409eff 80%, transparent);
  height: 3px;
}

/* 拖拽手柄样式 */
.drag-handle {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: white;
  border: 2px solid #e4e7ed;
  border-radius: 20px;
  cursor: grab;
  transition: all 0.3s ease;
  font-size: 12px;
  color: #909399;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  user-select: none;
  z-index: 10;
}

.drag-handle:hover {
  border-color: #409eff;
  color: #409eff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
}

.drag-handle:active {
  cursor: grabbing;
}

.handle-active {
  border-color: #409eff;
  color: #409eff;
  background: #ecf5ff;
  transform: scale(1.05);
}

.drag-icon {
  font-size: 14px;
}

.drag-text {
  font-weight: 500;
  white-space: nowrap;
}

/* 题目卡片样式 */
.question-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e4e7ed;
  transition: all 0.3s ease;
}

.card-dragging {
  transform: scale(1.02);
  box-shadow: 0 8px 25px rgba(64, 158, 255, 0.3);
  border-color: #409eff;
  opacity: 0.9;
}

.card-drag-over {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(103, 194, 58, 0.3);
  border-color: #67c23a;
}

/* 拖拽元素样式 */
.dragging-element {
  z-index: 1000;
  pointer-events: none;
  transition: none !important;
}

.dragging-element .question-card {
  transform: scale(1.05) rotate(2deg);
  box-shadow: 0 15px 35px rgba(64, 158, 255, 0.4);
  border-color: #409eff;
  opacity: 0.95;
  transition: none !important;
}

.dragging-element .drag-handle {
  background: #409eff;
  color: white;
  border-color: #409eff;
  transform: scale(1.1);
  box-shadow: 0 8px 20px rgba(64, 158, 255, 0.4);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f0f2f5;
}

.question-number {
  font-size: 18px;
  font-weight: 600;
  color: #409eff;
}

.form-item {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #606266;
  font-size: 14px;
}

.options-container {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 16px;
  background-color: #fafbfc;
}

.option-item {
  margin-bottom: 16px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e4e7ed;
  transition: all 0.3s ease;
}

.option-item:hover {
  border-color: #409eff;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.1);
}

.correct-option {
  border-color: #67c23a;
  background-color: #f0f9eb;
}

.option-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.option-content-inline {
  flex: 1;
}

.option-input {
  width: 100%;
}

.option-rich-editor {
  margin-top: 16px;
  padding: 16px;
  border: 1px dashed #dcdfe6;
  border-radius: 8px;
  background-color: #f8f9fb;
}

.rich-editor-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}

.add-option-btn {
  width: 100%;
  margin-top: 8px;
  border-style: dashed;
}

.correct-answer-display {
  margin-top: 8px;
}

.answer-tag {
  font-size: 14px;
}

/* 拖拽遮罩层 */
.drag-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.drag-hint {
  background-color: white;
  padding: 20px 28px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 16px;
  color: #409eff;
  border: 2px solid #409eff;
  backdrop-filter: blur(10px);
  max-width: 400px;
}

.drag-hint-icon {
  font-size: 28px;
  animation: rotate 2s linear infinite;
}

.drag-hint-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.drag-hint-title {
  font-size: 16px;
  font-weight: 600;
  color: #409eff;
}

.drag-hint-subtitle {
  font-size: 14px;
  color: #67c23a;
  font-weight: 500;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 插入指示器动画 */
@keyframes pulse {
  0% {
    opacity: 0.6;
    transform: scaleY(1);
  }
  50% {
    opacity: 1;
    transform: scaleY(1.2);
  }
  100% {
    opacity: 0.6;
    transform: scaleY(1);
  }
}

/* 拖拽时的平滑过渡 */
.question-wrapper {
  transition: transform 0.2s ease;
}

.question-wrapper:not(.dragging-element) {
  transition: all 0.3s ease;
}

/* 拖拽时其他元素的响应效果 */
.questions-list:has(.dragging-element) .question-wrapper:not(.dragging-element) {
  transition: transform 0.2s ease;
}

.questions-list:has(.dragging-element) .question-wrapper:not(.dragging-element):hover {
  transform: translateY(-2px);
}

/* 预览样式 */
.preview-content {
  max-height: 70vh;
  overflow-y: auto;
  padding: 20px;
}

.preview-question {
  margin-bottom: 30px;
  padding-bottom: 20px;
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
  color: #e6a23c;
}
</style>

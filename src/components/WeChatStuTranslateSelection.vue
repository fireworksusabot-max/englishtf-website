<!--微信小程序端选择词数翻译文章-->
<template>
  <div class="app-container">
    <div class="text-selection-container">
      <div
          ref="textContainer"
          class="text-content"
          @touchstart="handleTouchStart"
          @touchend="handleTouchEnd"
          @contextmenu.prevent
      >
        <slot></slot>
      </div>
    </div>

    <!-- 选择手柄浮窗 (在微信中可能不需要，因为原生选择会有手柄，但为了保持一致性先保留，视情况隐藏) -->
    <div v-if="showHandles" class="selection-overlay">
      <div
          v-for="(handle, index) in handles"
          :key="index"
          class="selection-handle"
          :style="handle.style"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#007AFF" stroke="white" stroke-width="2"/>
          <circle cx="12" cy="12" r="4" fill="white"/>
        </svg>
      </div>
    </div>

    <!-- 复制按钮浮窗 -->
    <div
        v-if="showCopyBar"
        class="copy-bar"
        :class="copyBar.class"
        :style="copyBar.style"
    >
      <span @click="translateText">
        <button class="copy-btn">翻译</button>
        <div class="copy-bar-arrow" :class="copyBar.arrowClass" />
      </span>
      <el-divider direction="vertical" />
      <span @click="copyText">
        <button class="copy-btn">复制</button>
        <div class="copy-bar-arrow" :class="copyBar.arrowClass" />
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import { ElMessage } from "element-plus";

// 控制复制按钮浮窗的显示状态
const showCopyBar = ref(false)
// 控制选择手柄的显示状态
const showHandles = ref(false)
// 当前选中的文本内容
const selectedText = ref('')
const textContainer = ref(null)

const copyBar = reactive({
  style: { top: '0px', left: '0px' },
  class: '',
  arrowClass: ''
})

const handles = reactive([
  { style: { top: '0px', left: '0px' } }, // 开始手柄
  { style: { top: '0px', left: '0px' } }  // 结束手柄
])

const emit = defineEmits(['update:translateText'])

// 滚动防抖定时器
let scrollTimer = null

const CONFIG = {
  SCROLL_DEBOUNCE: 50,
  COPY_BAR_SIZE: { width: 80, height: 44 },
  HANDLE_SIZE: 24,
  MARGINS: { edge: 20, bar: 12 }
}

// 监听 selectionchange 事件
onMounted(() => {
  document.addEventListener('selectionchange', handleSelectionChange)
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('selectionchange', handleSelectionChange)
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleDocumentClick)
  if (scrollTimer) clearTimeout(scrollTimer)
})

/**
 * 处理 selectionchange 事件
 */
const handleSelectionChange = () => {
  const selection = window.getSelection()
  const text = selection.toString()

  if (text) {
    selectedText.value = text
    if (selection.rangeCount > 0) {
      updateUIPositions(selection)
      showHandles.value = true
      showCopyBar.value = true
    }
  } else {
    // 延时隐藏，避免闪烁
    setTimeout(() => {
      const currentSelection = window.getSelection()
      if (!currentSelection.toString()) {
        hideUI()
      }
    }, 100)
  }
}

const handleTouchStart = () => {
  // 可以在这里添加一些触摸反馈，但主要依赖 selectionchange
}

const handleTouchEnd = () => {
  // 可以在这里处理选区确认
  setTimeout(() => {
    const selection = window.getSelection()
    if (selection && selection.toString().trim()) {
      // 保持UI显示
    } else {
      hideUI()
    }
  }, 100)
}

const updateUIPositions = (selection) => {
  const range = selection.getRangeAt(0)
  const selectionRect = range.getBoundingClientRect()
  const rects = range.getClientRects()

  updateCopyBarPosition(selectionRect)
  updateHandlePositions(rects)
}

const updateCopyBarPosition = (rect) => {
  const { width: barWidth, height: barHeight } = CONFIG.COPY_BAR_SIZE
  const { edge, bar } = CONFIG.MARGINS
  const viewport = { width: window.innerWidth, height: window.innerHeight }

  let x = rect.left + rect.width / 2 - barWidth / 2
  x = Math.max(edge, Math.min(x, viewport.width - barWidth - edge))

  const spaceAbove = rect.top
  const spaceBelow = viewport.height - rect.bottom
  const isAbove = spaceAbove >= barHeight + bar && spaceAbove >= spaceBelow

  let y = isAbove
      ? Math.max(edge, rect.top - barHeight - bar)
      : Math.min(viewport.height - barHeight - edge, rect.bottom + bar)

  copyBar.style = { top: `${y}px`, left: `${x}px` }
  copyBar.class = isAbove ? 'position-above' : 'position-below'
  copyBar.arrowClass = isAbove ? 'arrow-down' : 'arrow-up'
}

const updateHandlePositions = (rects) => {
  if (!rects.length) return

  const { edge } = CONFIG.MARGINS
  const size = CONFIG.HANDLE_SIZE
  const viewport = { width: window.innerWidth, height: window.innerHeight }

  const firstRect = rects[0]
  let startX = Math.max(edge, Math.min(firstRect.left - size/2, viewport.width - size - edge))
  let startY = Math.max(edge, Math.min(firstRect.top - size/2, viewport.height - size - edge))
  handles[0].style = { top: `${startY}px`, left: `${startX}px` }

  const lastRect = rects[rects.length - 1]
  let endX = Math.max(edge, Math.min(lastRect.right - size/2, viewport.width - size - edge))
  let endY = Math.max(edge, Math.min(lastRect.bottom - size/2, viewport.height - size - edge))
  handles[1].style = { top: `${endY}px`, left: `${endX}px` }
}

const hideUI = () => {
  showCopyBar.value = false
  showHandles.value = false
  selectedText.value = ''
}

const copyText = async () => {
  if (!selectedText.value) return
  await navigator.clipboard.writeText(selectedText.value)
  ElMessage.success(`已复制: ${selectedText.value}`)
  hideUI()
  window.getSelection()?.removeAllRanges()
}

const translateText = () => {
  if (!selectedText.value) return
  emit('update:translateText', selectedText.value);
  hideUI()
  window.getSelection()?.removeAllRanges()
}

const handleScroll = () => {
  if (scrollTimer) clearTimeout(scrollTimer)
  scrollTimer = setTimeout(hideUI, CONFIG.SCROLL_DEBOUNCE)
}

const handleDocumentClick = (event) => {
  if (!event.target.closest('.copy-bar, .selection-overlay, .text-content')) {
    hideUI()
    window.getSelection()?.removeAllRanges()
  }
}

defineExpose({
  selectedText
})
</script>

<style scoped lang="scss">
.app-container {
  margin: 0 auto;
  background: white;
  position: relative;
}

.text-content {
  line-height: 1.6;
  color: #333;
  user-select: text !important;
  -webkit-user-select: text !important;
  -webkit-touch-callout: none; /* 禁用系统默认菜单 */
  position: relative;

  :deep(p) {
    font-size:10px;
    margin-bottom: 16px;
  }
}

.selection-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1001;
}

.selection-handle {
  position: fixed;
  width: 24px;
  height: 24px;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  z-index: 1002;

  svg {
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
    transition: transform 0.1s ease;
  }

  &:active svg {
    transform: scale(1.1);
  }
}

.copy-bar {
  position: fixed;
  background: #007AFF;
  border-radius: 10px;
  padding: 10px 18px;
  box-shadow: 0 6px 20px rgba(0, 122, 255, 0.4);
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;

  &.position-above .copy-bar-arrow.arrow-down {
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    border: 10px solid transparent;
    border-top-color: #007AFF;
  }

  &.position-below .copy-bar-arrow.arrow-up {
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    border: 10px solid transparent;
    border-bottom-color: #007AFF;
  }
}

.copy-bar-arrow {
  position: absolute;
  width: 0;
  height: 0;
}

.copy-btn {
  background: none;
  border: none;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: scale(1.05);
  }

  &:active {
    background-color: rgba(255, 255, 255, 0.2);
    transform: scale(0.95);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

::selection {
  background-color: rgba(0, 122, 255, 0.25);
}

@media (max-width: 480px) {
  .copy-bar {
    border-radius: 8px;
  }
  .copy-btn {
    font-size: 13px;
    padding: 3px 6px;
  }
  .selection-handle {
    width: 22px;
    height: 22px;
    svg {
      width: 22px;
      height: 22px;
    }
  }
}
</style>

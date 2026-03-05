<template>
  <div class="app-container">
    <div class="text-selection-container">
      <div
          ref="textContainer"
          class="text-content"
          @touchstart="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
          @contextmenu.prevent
          v-html="textContent"
      />
    </div>

    <!-- 选择手柄浮窗 -->
    <div v-if="showHandles" class="selection-overlay">
      <div
          v-for="(handle, index) in handles"
          :key="index"
          class="selection-handle"
          :style="handle.style"
          @touchstart="(e) => handleHandleTouchStart(e, index)"
          @touchmove="(e) => handleHandleTouchMove(e, index)"
          @touchend="handleHandleTouchEnd"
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
        @click="copyText"
    >
      <button class="copy-btn">复制</button>
      <div class="copy-bar-arrow" :class="copyBar.arrowClass" />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

// 文本内容
const textContent = ref(`
  <p>这是一段可以进行划词选择的文本内容。你可以用手指在这段文字上滑动来选择文本，选中后会在合适位置出现复制按钮。</p>
  <p>继续测试文本选择功能，这里有更多的文字内容供你进行划词操作。长按并拖拽可以选择你想要的文本片段。复制按钮会智能调整位置，确保始终在可视区域内。</p>
  <p>Vue3的setup语法糖让开发变得更加简洁和高效。通过组合式API，我们可以更好地组织和复用代码逻辑。当选中的文本在页面顶部时，复制按钮会显示在选中区域下方。</p>
  <p>移动端的文本选择需要处理触摸事件，包括touchstart、touchmove和touchend。通过这些事件可以实现自定义的文本选择功能。当选中的文本在页面底部时，复制按钮会显示在选中区域上方。</p>
  <p>当用户选中文本后，我们可以获取选中的内容并显示相应的操作按钮，比如复制、分享等功能。复制按钮还会根据选中区域的宽度和位置自动调整水平位置，避免溢出屏幕边缘。</p>
  <p>这个功能特别适用于移动端应用，可以提供流畅的文本选择和操作体验。无论用户在页面的任何位置选择文本，复制按钮都会智能定位，确保用户能够方便地使用。</p>
  <p>测试长文本选择：当选中的文本跨越多行时，复制按钮会根据选中区域的整体位置进行智能定位。系统会计算选中区域的中心点，并确保复制按钮在最佳位置显示，既不会遮挡选中的文本，也不会超出屏幕边界。</p>
  <p>现在测试底部文本选择问题修复：这段文本位于页面底部，应该可以正常选中。通过修复浮窗层级和事件处理逻辑，现在所有文本都可以被正常选择了。</p>
  <p>最后一段测试文本：这是页面最底部的文本内容，用来验证底部文本选择功能是否正常工作。如果你能选中这段文字，说明修复成功了。</p>
`)

// 控制复制按钮浮窗的显示状态
const showCopyBar = ref(false)
// 控制选择手柄的显示状态
const showHandles = ref(false)
// 当前选中的文本内容
const selectedText = ref('')

/**
 * 复制按钮的状态管理
 * @property {Object} style - 复制按钮的位置样式
 * @property {string} class - 复制按钮的CSS类名
 * @property {string} arrowClass - 箭头指示器的CSS类名
 */
const copyBar = reactive({
  style: { top: '0px', left: '0px' },
  class: '',
  arrowClass: ''
})

/**
 * 选择手柄的状态管理
 * 数组包含两个手柄：[0]开始手柄，[1]结束手柄
 */
const handles = reactive([
  { style: { top: '0px', left: '0px' } }, // 开始手柄
  { style: { top: '0px', left: '0px' } }  // 结束手柄
])

/**
 * 触摸交互状态管理
 * @property {boolean} isSelecting - 是否正在进行文本选择
 * @property {boolean} isDragging - 是否正在拖拽手柄
 * @property {number} dragHandleIndex - 当前拖拽的手柄索引
 * @property {number} startX - 触摸开始的X坐标
 * @property {number} startY - 触摸开始的Y坐标
 * @property {number} startTime - 触摸开始的时间戳
 * @property {number} moveCount - 触摸移动的次数
 */
const touchState = reactive({
  isSelecting: false,
  isDragging: false,
  dragHandleIndex: -1,
  startX: 0,
  startY: 0,
  startTime: 0,
  moveCount: 0
})

// 长按检测定时器
let longPressTimer = null
// 滚动防抖定时器
let scrollTimer = null

/**
 * 配置常量 - 包含所有可调节的参数
 */
const CONFIG = {
  LONG_PRESS_DELAY: 200,           // 长按检测延迟时间(ms)
  SCROLL_DEBOUNCE: 50,             // 滚动防抖延迟时间(ms)
  MIN_MOVE_FOR_SCROLL: 20,         // 判断为滚动的最小移动距离(px)
  MAX_WORD_LENGTH: 10,             // 单词选择的最大长度
  COPY_BAR_SIZE: { width: 80, height: 44 }, // 复制按钮的尺寸
  HANDLE_SIZE: 24,                 // 选择手柄的尺寸
  MARGINS: { edge: 20, bar: 12 }   // 边距配置
}

// ==================== 主要触摸事件处理器 ====================

/**
 * 处理触摸开始事件
 * @param {TouchEvent} event - 触摸事件对象
 */
const handleTouchStart = (event) => {
  // 如果触摸的是浮窗元素或需要隐藏UI，则直接返回
  if (isOverlayElement(event.target) || shouldHideUI()) return

  // 记录触摸开始的状态信息
  const touch = event.touches[0]
  Object.assign(touchState, {
    startX: touch.clientX,
    startY: touch.clientY,
    startTime: Date.now(),
    moveCount: 0,
    isSelecting: false
  })

  // 清除之前的长按定时器，设置新的长按检测
  clearTimer(longPressTimer)
  longPressTimer = setTimeout(startTextSelection, CONFIG.LONG_PRESS_DELAY)
}

/**
 * 处理触摸移动事件
 * @param {TouchEvent} event - 触摸事件对象
 */
const handleTouchMove = (event) => {
  // 如果正在拖拽手柄，不处理文本选择
  if (touchState.isDragging) return

  // 记录移动次数
  touchState.moveCount++
  const touch = event.touches[0]
  const deltaY = Math.abs(touch.clientY - touchState.startY)

  // 检测是否为滚动手势 - 如果垂直移动距离大于阈值，认为是滚动
  if (!touchState.isSelecting && deltaY > CONFIG.MIN_MOVE_FOR_SCROLL) {
    clearTimer(longPressTimer)
    return
  }

  // 如果已进入文本选择模式，阻止默认行为并执行文本选择
  if (touchState.isSelecting) {
    event.preventDefault()
    selectTextByCoordinates(
        touchState.startX, touchState.startY,
        touch.clientX, touch.clientY
    )
  }
}

/**
 * 处理触摸结束事件
 * @param {TouchEvent} event - 触摸事件对象
 */
const handleTouchEnd = () => {
  // 清除长按定时器
  clearTimer(longPressTimer)

  // 如果正在拖拽手柄，结束拖拽状态
  if (touchState.isDragging) {
    touchState.isDragging = false
    touchState.dragHandleIndex = -1
    return
  }

  // 如果不是文本选择状态，延迟隐藏UI
  if (!touchState.isSelecting) {
    setTimeout(hideUI, 50)
    return
  }

  // 结束文本选择，延迟确认选择结果
  touchState.isSelecting = false
  setTimeout(finalizeSelection, 100)
}

// ==================== 手柄拖拽事件处理器 ====================

/**
 * 处理手柄触摸开始事件
 * @param {TouchEvent} event - 触摸事件对象
 * @param {number} index - 手柄索引 (0=开始手柄, 1=结束手柄)
 */
const handleHandleTouchStart = (event, index) => {
  event.preventDefault()
  event.stopPropagation()
  touchState.isDragging = true
  touchState.dragHandleIndex = index
}

/**
 * 处理手柄触摸移动事件
 * @param {TouchEvent} event - 触摸事件对象
 * @param {number} index - 手柄索引
 */
const handleHandleTouchMove = (event, index) => {
  if (!touchState.isDragging || touchState.dragHandleIndex !== index) return

  event.preventDefault()
  const touch = event.touches[0]
  // 根据手柄类型更新文本选择
  updateSelectionByHandle(index === 0 ? 'start' : 'end', touch.clientX, touch.clientY)
}

/**
 * 处理手柄触摸结束事件
 * @param {TouchEvent} event - 触摸事件对象
 */
const handleHandleTouchEnd = (event) => {
  event.preventDefault()
  touchState.isDragging = false
  touchState.dragHandleIndex = -1
}

// ==================== 工具函数 ====================

/**
 * 检查目标元素是否为浮窗元素
 * @param {Element} target - 目标DOM元素
 * @returns {boolean} 是否为浮窗元素
 */
const isOverlayElement = (target) => {
  return target.closest('.copy-bar, .selection-overlay')
}

/**
 * 检查是否应该隐藏UI
 * @returns {boolean} 如果当前有UI显示则隐藏并返回true
 */
const shouldHideUI = () => {
  if (showCopyBar.value || showHandles.value) {
    hideUI()
    return true
  }
  return false
}

/**
 * 清除定时器的通用方法
 * @param {number|null} timer - 定时器ID
 */
const clearTimer = (timer) => {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

/**
 * 开始文本选择 - 在长按检测成功后调用
 */
const startTextSelection = () => {
  if (touchState.moveCount < 3) {
    touchState.isSelecting = true
    selectWordAtPoint(touchState.startX, touchState.startY)
  }
}

/**
 * 完成文本选择 - 在触摸结束后确认选择结果
 */
const finalizeSelection = () => {
  const selection = window.getSelection()
  if (selection?.toString().trim()) {
    selectedText.value = selection.toString().trim()
    updateUIPositions(selection)
    showHandles.value = true
    showCopyBar.value = true
  } else {
    hideUI()
  }
}

// ==================== UI位置计算方法 ====================

/**
 * 更新所有UI元素的位置
 * @param {Selection} selection - 当前的文本选择对象
 */
const updateUIPositions = (selection) => {
  const range = selection.getRangeAt(0)
  const selectionRect = range.getBoundingClientRect()
  const rects = range.getClientRects()

  updateCopyBarPosition(selectionRect)
  updateHandlePositions(rects)
}

/**
 * 计算并更新复制按钮的位置
 * @param {DOMRect} rect - 选中文本的边界矩形
 */
const updateCopyBarPosition = (rect) => {
  const { width: barWidth, height: barHeight } = CONFIG.COPY_BAR_SIZE
  const { edge, bar } = CONFIG.MARGINS
  const viewport = { width: window.innerWidth, height: window.innerHeight }

  // 计算水平位置 - 居中对齐，但不超出屏幕边界
  let x = rect.left + rect.width / 2 - barWidth / 2
  x = Math.max(edge, Math.min(x, viewport.width - barWidth - edge))

  // 计算垂直位置 - 优先显示在上方，空间不够时显示在下方
  const spaceAbove = rect.top
  const spaceBelow = viewport.height - rect.bottom
  const isAbove = spaceAbove >= barHeight + bar && spaceAbove >= spaceBelow

  let y = isAbove
      ? Math.max(edge, rect.top - barHeight - bar)
      : Math.min(viewport.height - barHeight - edge, rect.bottom + bar)

  // 更新复制按钮的样式和类名
  copyBar.style = { top: `${y}px`, left: `${x}px` }
  copyBar.class = isAbove ? 'position-above' : 'position-below'
  copyBar.arrowClass = isAbove ? 'arrow-down' : 'arrow-up'
}

/**
 * 计算并更新选择手柄的位置
 * @param {DOMRectList} rects - 选中文本的所有矩形区域
 */
const updateHandlePositions = (rects) => {
  if (!rects.length) return

  const { edge } = CONFIG.MARGINS
  const size = CONFIG.HANDLE_SIZE
  const viewport = { width: window.innerWidth, height: window.innerHeight }

  // 计算开始手柄位置 - 位于第一个字符的左上角
  const firstRect = rects[0]
  let startX = Math.max(edge, Math.min(firstRect.left - size/2, viewport.width - size - edge))
  let startY = Math.max(edge, Math.min(firstRect.top - size/2, viewport.height - size - edge))
  handles[0].style = { top: `${startY}px`, left: `${startX}px` }

  // 计算结束手柄位置 - 位于最后一个字符的右下角
  const lastRect = rects[rects.length - 1]
  let endX = Math.max(edge, Math.min(lastRect.right - size/2, viewport.width - size - edge))
  let endY = Math.max(edge, Math.min(lastRect.bottom - size/2, viewport.height - size - edge))
  handles[1].style = { top: `${endY}px`, left: `${endX}px` }
}

// ==================== 文本选择核心方法 ====================

/**
 * 在指定坐标点选择单词
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 */
const selectWordAtPoint = (x, y) => {
  try {
    // 获取坐标点的元素和文本节点
    const element = getElementAtPoint(x, y)
    const textNode = getTextNode(element)
    if (!textNode) return

    // 获取文本偏移量和单词边界
    const offset = getTextOffset(textNode, x, y)
    const { start, end } = getWordBoundaries(textNode.textContent, offset)

    // 创建选择范围
    if (end > start) {
      const range = document.createRange()
      range.setStart(textNode, start)
      range.setEnd(textNode, end)

      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
    }
  } catch (error) {
    console.warn('单词选择失败:', error)
  }
}

/**
 * 根据起始和结束坐标选择文本
 * @param {number} startX - 起始X坐标
 * @param {number} startY - 起始Y坐标
 * @param {number} endX - 结束X坐标
 * @param {number} endY - 结束Y坐标
 */
const selectTextByCoordinates = (startX, startY, endX, endY) => {
  try {
    // 获取起始和结束位置的元素
    const startElement = getElementAtPoint(startX, startY)
    const endElement = getElementAtPoint(endX, endY)

    // 获取对应的文本节点
    if (!startElement || !endElement) return

    const startTextNode = getTextNode(startElement)
    const endTextNode = getTextNode(endElement)

    if (startTextNode && endTextNode) {
      const range = document.createRange()
      range.setStart(startTextNode, getTextOffset(startTextNode, startX, startY))
      range.setEnd(endTextNode, getTextOffset(endTextNode, endX, endY))

      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
    }
  } catch (error) {
    console.warn('文本选择失败:', error)
  }
}

// ==================== DOM操作辅助方法 ====================

/**
 * 获取指定坐标点的DOM元素，排除浮窗元素的干扰
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @returns {Element|null} DOM元素
 */
const getElementAtPoint = (x, y) => {
  // 临时禁用浮窗元素的指针事件，避免干扰坐标检测
  const overlays = document.querySelectorAll('.copy-bar, .selection-overlay')
  overlays.forEach(el => el.style.pointerEvents = 'none')

  const element = document.elementFromPoint(x, y)

  // 恢复浮窗元素的指针事件
  overlays.forEach(el => el.style.pointerEvents = '')
  return element
}

/**
 * 从DOM元素中获取文本节点
 * @param {Element} element - DOM元素
 * @returns {Text|null} 文本节点
 */
const getTextNode = (element) => {
  // 如果本身就是文本节点，直接返回
  if (element?.nodeType === Node.TEXT_NODE) return element

  // 遍历子节点寻找文本节点
  for (const child of element?.childNodes || []) {
    if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
      return child
    }
  }
  return null
}

/**
 * 获取文本节点中指定坐标对应的文本偏移量
 * @param {Text} textNode - 文本节点
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @returns {number} 文本偏移量
 */
const getTextOffset = (textNode, x, y) => {
  const text = textNode.textContent
  const range = document.createRange()

  let bestOffset = 0
  let minDistance = Infinity

  // 遍历每个字符位置，找到距离目标坐标最近的位置
  for (let i = 0; i <= text.length; i++) {
    range.setStart(textNode, i)
    range.setEnd(textNode, i)

    const rect = range.getBoundingClientRect()
    const distance = Math.abs(rect.left - x) + Math.abs(rect.top - y)

    if (distance < minDistance) {
      minDistance = distance
      bestOffset = i
    }
  }

  return bestOffset
}

/**
 * 获取单词的边界位置
 * @param {string} text - 文本内容
 * @param {number} offset - 当前偏移量
 * @returns {Object} 包含start和end属性的边界对象
 */
const getWordBoundaries = (text, offset) => {
  // 定义单词字符检测函数 - 支持英文字母数字和中文字符
  const isWordChar = char => /[\w\u4e00-\u9fff]/.test(char)

  let start = offset
  let end = offset

  // 向前查找单词开始位置
  while (start > 0 && isWordChar(text[start - 1])) start--
  // 向后查找单词结束位置
  while (end < text.length && isWordChar(text[end])) end++

  // 限制中文选择长度，避免选中过长的内容
  if (end - start > CONFIG.MAX_WORD_LENGTH && /[\u4e00-\u9fff]/.test(text.substring(start, end))) {
    start = Math.max(0, offset - 2)
    end = Math.min(text.length, offset + 3)
  }

  return { start, end }
}

/**
 * 通过手柄拖拽更新文本选择
 * @param {string} type - 手柄类型 ('start' | 'end')
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 */
const updateSelectionByHandle = (type, x, y) => {
  // 这里可以实现手柄拖拽更新选择的逻辑
  // 为简化代码，此处省略具体实现
}

// ==================== UI控制方法 ====================

/**
 * 隐藏所有选择相关的UI元素
 */
const hideUI = () => {
  showCopyBar.value = false
  showHandles.value = false
  window.getSelection()?.removeAllRanges()
  selectedText.value = ''
  clearTimer(scrollTimer)
}

/**
 * 复制选中的文本到剪贴板
 */
const copyText = async () => {
  if (!selectedText.value) return

  try {
    // 尝试使用现代剪贴板API
    await navigator.clipboard.writeText(selectedText.value)
    alert(`已复制: ${selectedText.value}`)
  } catch (error) {
    // 降级处理 - 显示复制内容
    alert(`复制内容: ${selectedText.value}`)
  }

  hideUI()
}

// ==================== 全局事件监听器 ====================

/**
 * 处理页面滚动事件 - 滚动时隐藏UI以避免位置错乱
 */
const handleScroll = () => {
  clearTimer(scrollTimer)
  scrollTimer = setTimeout(hideUI, CONFIG.SCROLL_DEBOUNCE)
}

/**
 * 处理文档点击事件 - 点击非相关区域时隐藏UI
 * @param {Event} event - 点击事件对象
 */
const handleDocumentClick = (event) => {
  // 如果点击的不是文本选择相关区域，隐藏UI
  if (!event.target.closest('.copy-bar, .selection-overlay, .text-content')) {
    hideUI()
  }
}


onMounted(() => {
  // 添加全局事件监听器
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  // 移除全局事件监听器
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleDocumentClick)

  // 清理定时器
  clearTimer(longPressTimer)
  clearTimer(scrollTimer)
})
</script>

<style scoped lang="scss">
.app-container {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  min-height: 100vh;
  position: relative; // 相对定位，为浮窗元素提供定位上下文
}

.text-selection-container {
  padding: 20px;
  padding-bottom: 100px;
}

.text-content {
  line-height: 1.6;
  font-size: 16px;
  color: #333;
  user-select: text; // 允许用户选择文本

  :deep(p) {
    margin-bottom: 16px;
    padding: 8px 0;
  }
}

/* 选择手柄浮窗层_覆盖整个屏幕的透明层 */
.selection-overlay {
  position: fixed; // 固定定位，相对于视窗
  inset: 0; // 覆盖整个视窗
  pointer-events: none; // 默认不接收指针事件，避免影响文本选择
  z-index: 1001;
}

/* 选择手柄_文本选择范围的拖拽点 */
.selection-handle {
  position: fixed;         // 固定定位
  width: 24px;            // 手柄宽度
  height: 24px;           // 手柄高度
  pointer-events: auto;    // 启用指针事件，可以点击和拖拽
  touch-action: none;      // 禁用浏览器默认的触摸行为
  user-select: none;       // 禁止选择手柄本身
  z-index: 1002;          // 最高层级，确保在所有元素之上

  /* 手柄内的SVG图标样式 */
  svg {
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3)); // 阴影效果
    transition: transform 0.1s ease;                     // 变换动画
  }

  /* 手柄激活状态 - 点击时的放大效果 */
  &:active svg {
    transform: scale(1.1);   // 放大110%
  }
}

/* 复制按钮浮窗 */
.copy-bar {
  position: fixed;                              // 固定定位
  background: #007AFF;                          // iOS蓝色背景
  border-radius: 10px;                          // 圆角边框
  padding: 10px 18px;                           // 内边距
  box-shadow: 0 6px 20px rgba(0, 122, 255, 0.4); // 蓝色阴影效果
  z-index: 1000;                                // 高层级
  animation: fadeIn 0.3s ease-out;              // 淡入动画
  display: flex;                                // 弹性布局
  align-items: center;                          // 垂直居中
  justify-content: center;                      // 水平居中
  pointer-events: auto;                         // 启用指针事件

  /* 复制按钮位于选中文本上方时的箭头样式 */
  &.position-above .copy-bar-arrow.arrow-down {
    bottom: -10px;                             // 位于按钮底部外侧
    left: 50%;                                 // 水平居中
    transform: translateX(-50%);               // 精确居中对齐
    border: 10px solid transparent;            // 透明边框创建三角形
    border-top-color: #007AFF;                 // 顶部边框颜色，形成向下箭头
  }

  /* 复制按钮位于选中文本下方时的箭头样式 */
  &.position-below .copy-bar-arrow.arrow-up {
    top: -10px;                                // 位于按钮顶部外侧
    left: 50%;                                 // 水平居中
    transform: translateX(-50%);               // 精确居中对齐
    border: 10px solid transparent;            // 透明边框创建三角形
    border-bottom-color: #007AFF;              // 底部边框颜色，形成向上箭头
  }
}

/* 复制按钮箭头指示器 - 指向选中文本的三角形箭头 */
.copy-bar-arrow {
  position: absolute;      // 绝对定位，相对于复制按钮
  width: 0;               // 宽度为0，配合边框创建三角形
  height: 0;              // 高度为0，配合边框创建三角形
}


/* 复制按钮 */
.copy-btn {
  background: none;
  border: none;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;  // 所有属性的过渡动画

  /* 鼠标悬停效果 */
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: scale(1.05);                      // 轻微放大
  }

  /* 按钮激活效果 */
  &:active {
    background-color: rgba(255, 255, 255, 0.2);
    transform: scale(0.95);                      // 轻微缩小
  }
}

/* ==================== 动画效果 ==================== */

/* 淡入动画 - 复制按钮出现时的动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;                                // 起始：完全透明
    transform: translateY(-5px) scale(0.95);   // 起始：向上偏移并缩小
  }
  to {
    opacity: 1;                                // 结束：完全不透明
    transform: translateY(0) scale(1);         // 结束：正常位置和大小
  }
}

/* ==================== 文本选择样式 ==================== */

/* 文本选择高亮颜色 - 用户选中文本时的背景色 */
::selection {
  background-color: rgba(0, 122, 255, 0.25);  // 半透明蓝色背景
}


@media (max-width: 480px) {
  .text-selection-container {
    padding: 15px 15px 80px;
  }

  .text-content {
    font-size: 15px;
  }

  .copy-bar {
    padding: 8px 14px;
    border-radius: 8px;
  }

  /* 移动端复制按钮文字调整 */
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

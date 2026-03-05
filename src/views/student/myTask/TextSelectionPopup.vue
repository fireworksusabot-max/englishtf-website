<template>
  <div
      ref="containerRef"
      class="selectable-text"
      @mouseup="handleSelection"
      @touchstart="handleTouchStart"
      @touchmove="handleTouchMove"
      @touchend="handleTouchEnd"
      @touchcancel="resetTouchTimer"
  >
    <slot></slot>

    <!-- 高亮覆盖层 -->
    <div
        v-if="highlightInfo.visible"
        class="highlight-overlay"
        :style="highlightStyle"
    >
      <!-- 左侧拖拽手柄（向下箭头） -->
      <div
          class="drag-handle left-handle"
          @touchstart="startDrag($event, 'left')"
          @touchmove="onDrag"
          @touchend="endDrag"
      >
        <div class="arrow-down"></div>
      </div>

      <!-- 右侧拖拽手柄（向上箭头） -->
      <div
          class="drag-handle right-handle"
          @touchstart="startDrag($event, 'right')"
          @touchmove="onDrag"
          @touchend="endDrag"
      >
        <div class="arrow-up"></div>
      </div>
    </div>

    <!-- 弹窗 -->
    <div v-if="showPopup" class="selection-popup" :style="popupStyle">
      <div class="popup-content">
        <slot name="popup" :selectedText="selectedText">
          <div class="default-popup">
            <p>选中的文本: {{ selectedText }}</p>
            <button @click="copyText">复制</button>
            <button @click="closePopup">关闭</button>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'

const containerRef = ref(null)
const showPopup = ref(false)
const selectedText = ref('')
const popupStyle = ref({
  position: 'fixed',
  top: '10vh',
  left: '50%',
  transform: 'translateX(-50%)'
})

const touchTimer = ref(null)
const touchStartTime = ref(0)
const longPressTriggered = ref(false)

const highlightInfo = ref({
  visible: false,
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  range: null
})

const isDragging = ref(false)
const dragSide = ref('') // 'left' 或 'right'
const dragStartX = ref(0)
const dragThreshold = 5 // 降低拖拽阈值到5px

const highlightStyle = computed(() => ({
  position: 'absolute',
  left: `${highlightInfo.value.left}px`,
  top: `${highlightInfo.value.top}px`,
  width: `${highlightInfo.value.width}px`,
  height: `${highlightInfo.value.height}px`,
  backgroundColor: 'rgba(255, 68, 68, 0.6)',
  borderRadius: '3px',
  pointerEvents: 'none',
  zIndex: 10
}))

const handleSelection = () => {
  resetTouchTimer()
  const selection = window.getSelection()
  const text = selection.toString().trim()

  if (text.length > 0) {
    selectedText.value = text
    showPopup.value = true

    createPersistentHighlight(selection)

    const range = selection.getRangeAt(0)
    const rect = range.getBoundingClientRect()

    const offsetDistance = 80 // 4vh + 60px
    let popupTop = rect.top - offsetDistance
    if (popupTop < 10) {
      popupTop = rect.bottom + 10
    }

    popupStyle.value = {
      position: 'fixed',
      top: `${popupTop}px`,
      left: `${rect.left + rect.width / 2}px`,
      transform: 'translateX(-50%)',
      zIndex: 9999,
      maxWidth: '90vw'
    }

    document.addEventListener('click', handleClickOutside)
  }
}

const handleTouchStart = (e) => {
  if (isDragging.value) return

  // 如果是滚动操作，避免阻止默认事件
  if (Math.abs(e.touches[0].clientY - touchPosition.y) > 10) {
    return
  }

  e.preventDefault()
  touchStartTime.value = Date.now()
  longPressTriggered.value = false

  const touch = e.touches[0]
  touchPosition.x = touch.clientX
  touchPosition.y = touch.clientY

  window.getSelection().removeAllRanges()

  touchTimer.value = setTimeout(() => {
    longPressTriggered.value = true
    simulateTextSelection(e.target)
  }, 500)
}

const handleTouchMove = (e) => {
  if (isDragging.value) {
    onDrag(e)
    return
  }

  if (longPressTriggered.value) return

  // 在滑动超过一定距离时，允许滚动
  const deltaY = Math.abs(e.touches[0].clientY - touchPosition.y)
  if (deltaY > 10) {
    resetTouchTimer()
  }
}

const handleTouchEnd = (e) => {
  if (isDragging.value) {
    endDrag(e)
    return
  }

  const touchDuration = Date.now() - touchStartTime.value
  resetTouchTimer()

  if (touchDuration >= 300 && !longPressTriggered.value) {
    e.preventDefault()
    const touch = e.changedTouches[0]
    touchPosition.x = touch.clientX
    touchPosition.y = touch.clientY
    simulateTextSelection(e.target)
  }
}

const resetTouchTimer = () => {
  if (touchTimer.value) {
    clearTimeout(touchTimer.value)
    touchTimer.value = null
  }
}

const startDrag = (e, side) => {
  e.preventDefault()
  e.stopPropagation()

  isDragging.value = true
  dragSide.value = side
  dragStartX.value = e.touches[0].clientX
}

const onDrag = (e) => {
  if (!isDragging.value || !highlightInfo.value.range) return

  e.preventDefault()
  const currentX = e.touches[0].clientX
  const deltaX = currentX - dragStartX.value

  if (Math.abs(deltaX) >= dragThreshold) {
    const charCount = Math.round(deltaX / 10)
    extendSelection(dragSide.value, charCount)
    dragStartX.value = currentX
  }
}

const endDrag = (e) => {
  if (!isDragging.value) return

  e.preventDefault()
  e.stopPropagation()

  isDragging.value = false
  dragSide.value = ''
  dragStartX.value = 0

  if (highlightInfo.value.range) {
    rebuildSelection()
  }
}

const extendSelection = (side, charCount) => {
  if (!highlightInfo.value.range) return

  const range = highlightInfo.value.range.cloneRange()

  try {
    if (side === 'left') {
      extendRangeLeft(range, Math.abs(charCount))
    } else {
      extendRangeRight(range, Math.abs(charCount))
    }

    updateHighlightFromRange(range)
    selectedText.value = range.toString().trim()
  } catch (error) {
    console.warn('扩展选择时出错:', error)
  }
}

const extendRangeLeft = (range, charCount) => {
  const startContainer = range.startContainer
  const startOffset = range.startOffset

  if (startContainer.nodeType === Node.TEXT_NODE) {
    const newOffset = Math.max(0, startOffset - charCount)
    if (newOffset < startOffset) {
      range.setStart(startContainer, newOffset)
    } else if (newOffset === 0 && startOffset > 0) {
      const prevTextNode = findPreviousTextNode(startContainer)
      if (prevTextNode) {
        const remainingChars = charCount - startOffset
        const newOffset = Math.max(0, prevTextNode.textContent.length - remainingChars)
        range.setStart(prevTextNode, newOffset)
      }
    }
  }
}

const extendRangeRight = (range, charCount) => {
  const endContainer = range.endContainer
  const endOffset = range.endOffset

  if (endContainer.nodeType === Node.TEXT_NODE) {
    const maxOffset = endContainer.textContent.length
    const newOffset = Math.min(maxOffset, endOffset + charCount)
    if (newOffset > endOffset) {
      range.setEnd(endContainer, newOffset)
    } else if (newOffset === maxOffset && endOffset < maxOffset) {
      const nextTextNode = findNextTextNode(endContainer)
      if (nextTextNode) {
        const remainingChars = charCount - (maxOffset - endOffset)
        const newOffset = Math.min(nextTextNode.textContent.length, remainingChars)
        range.setEnd(nextTextNode, newOffset)
      }
    }
  }
}

const findPreviousTextNode = (node) => {
  let walker = document.createTreeWalker(
      containerRef.value,
      NodeFilter.SHOW_TEXT,
      null,
      false
  )

  walker.currentNode = node
  return walker.previousNode()
}

const findNextTextNode = (node) => {
  let walker = document.createTreeWalker(
      containerRef.value,
      NodeFilter.SHOW_TEXT,
      null,
      false
  )

  walker.currentNode = node
  return walker.nextNode()
}

const rebuildSelection = () => {
  if (!highlightInfo.value.range) return

  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(highlightInfo.value.range)

  selectedText.value = highlightInfo.value.range.toString().trim()
}

const updateHighlightFromRange = (range) => {
  const rect = range.getBoundingClientRect()
  const containerRect = containerRef.value.getBoundingClientRect()

  highlightInfo.value = {
    visible: true,
    left: rect.left - containerRect.left,
    top: rect.top - containerRect.top,
    width: rect.width,
    height: rect.height,
    range: range.cloneRange()
  }
}

const handleClickOutside = (event) => {
  // 判断点击的区域是否是 selectables-text 或者弹窗本身
  if (
      !event.target.closest('.selectable-text') &&
      !event.target.closest('.selection-popup')
  ) {
    closePopup()  // 如果点击的是其他区域，关闭弹窗
  }
}

const closePopup = () => {
  showPopup.value = false
  // 移除事件监听器
  document.removeEventListener('click', handleClickOutside)
  window.getSelection().removeAllRanges()
}


const copyText = () => {
  navigator.clipboard.writeText(selectedText.value)
      .then(() => {
        alert('已复制到剪贴板')
        closePopup()
      })
      .catch(err => {
        console.error('复制失败:', err)
      })
}

const createPersistentHighlight = (selection) => {
  if (selection.rangeCount === 0) return

  const range = selection.getRangeAt(0)
  const rect = range.getBoundingClientRect()
  const containerRect = containerRef.value.getBoundingClientRect()

  highlightInfo.value = {
    visible: true,
    left: rect.left - containerRect.left,
    top: rect.top - containerRect.top,
    width: rect.width,
    height: rect.height,
    range: range.cloneRange()
  }

  setTimeout(() => {
    window.getSelection().removeAllRanges()
  }, 100)
}

let touchPosition = { x: 0, y: 0 }

const simulateTextSelection = (target) => {
  document.body.style.webkitUserSelect = 'text'
  document.body.style.userSelect = 'text'
  target.style.webkitUserSelect = 'text'
  target.style.userSelect = 'text'

  const textInfo = getTextAtPosition(touchPosition.x, touchPosition.y)

  if (textInfo) {
    const { textNode, offset } = textInfo

    const range = document.createRange()
    const selection = window.getSelection()

    const charStart = Math.max(0, offset)
    const charEnd = Math.min(textNode.textContent.length, offset + 1)

    range.setStart(textNode, charStart)
    range.setEnd(textNode, charEnd)

    selection.removeAllRanges()
    selection.addRange(range)

    const selectedChar = range.toString().trim()
    if (selectedChar) {
      selectedText.value = selectedChar
      showPopup.value = true

      createPersistentHighlight(selection)

      const rect = range.getBoundingClientRect()

      const offsetDistance = 80
      let popupTop = rect.top - offsetDistance
      if (popupTop < 10) {
        popupTop = rect.bottom + 10
      }

      popupStyle.value = {
        position: 'fixed',
        top: `${popupTop}px`,
        left: `${rect.left + rect.width / 2}px`,
        transform: 'translateX(-50%)',
        zIndex: 9999,
        maxWidth: '90vw'
      }

      document.addEventListener('click', handleClickOutside)
    }

    setTimeout(() => {
      document.body.style.webkitUserSelect = 'none'
      document.body.style.userSelect = 'none'
      target.style.webkitUserSelect = 'none'
      target.style.userSelect = 'none'
    }, 100)
  }
}

const getTextAtPosition = (x, y) => {
  const range = document.caretRangeFromPoint(x, y)
  if (!range) return null

  const textNode = range.startContainer
  if (textNode.nodeType !== Node.TEXT_NODE) return null

  return {
    textNode,
    offset: range.startOffset
  }
}

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  resetTouchTimer()
})
</script>


<style scoped>
.selectable-text {
  position: relative;
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-drag: none;
  -webkit-user-modify: none;
}

.highlight-overlay {
  position: absolute;
  background-color: rgba(255, 68, 68, 0.6);
  border-radius: 3px;
  pointer-events: none;
  z-index: 10;
}

.drag-handle {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background-color: rgba(255, 68, 68, 0.9);
  pointer-events: auto;
  cursor: ew-resize;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.left-handle {
  left: -12px;
}

.right-handle {
  right: -12px;
}

/* 向下箭头 */
.arrow-down {
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 8px solid white;
}

/* 向上箭头 */
.arrow-up {
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 8px solid white;
}

.selection-popup {
  position: fixed;
  z-index: 9999;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 12px;
  max-width: 90vw;
}

.popup-content {
  min-width: 150px;
}

.default-popup {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.default-popup p {
  margin: 0;
  font-size: 14px;
  color: #333;
}

.default-popup button {
  padding: 6px 12px;
  cursor: pointer;
  border: 1px solid #ccc;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 14px;
  transition: background-color 0.2s;
}

.default-popup button:hover {
  background: #e0e0e0;
}

.default-popup button:active {
  background: #d0d0d0;
}

/* 确保高亮样式优先级 */
:deep(.persistent-highlight) {
  background-color: #ff4444 !important;
  color: white !important;
}
</style>

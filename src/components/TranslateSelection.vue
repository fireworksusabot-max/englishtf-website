<!--选择词数翻译文章-->
<template>
  <div v-if="isDesktop" @mouseup="handleMouseUp">
    <slot></slot>
    <div v-if="translation" :style="popupStyle" class="translation-popup">
      {{ translation }}
    </div>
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

import {ref,defineExpose, reactive, onMounted, onBeforeUnmount, watch} from 'vue';

const translation = ref(null);                    // 翻译
const selectedText = ref('');                     // 划词
const showActionBar = ref(false);                 // 是否显示操作栏
const popupStyle = reactive({
  position: 'absolute',
  left: '0px',
  top: '0px',
  background: 'white',
  border: '1px solid black',
  padding: '10px',
  zIndex: 1000,
}); // 弹窗样式

// 操作栏样式
const actionBarStyle = reactive({
  position: 'absolute',
  left: '0px',
  top: '0px',
  background: 'rgba(0, 0, 0, 0.7)',
  borderRadius: '4px',
  padding: '5px 10px',
  zIndex: 1001,
});

// 移动端触摸相关变量
const touchStartTime = ref(0);
const touchStartX = ref(0);
const touchStartY = ref(0);
const isLongPress = ref(false);
const longPressTimer = ref(null);
const LONG_PRESS_DURATION = 500; // 长按时间阈值（毫秒）
const MOVE_THRESHOLD = 10; // 移动阈值（像素）
const topValue = ref('98%')
/**
 * 划词方法
 * @returns {Promise<void>}
 */
const handleMouseUp = async () => {
  const selection = window.getSelection();
  selectedText.value = selection.toString().trim();
  // if (selectedText) {
  if (selectedText.value && selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    popupStyle.left = `${rect.left + window.scrollX}px`;
    popupStyle.top = `${rect.bottom + window.scrollY}px`;

    // 调用翻译 API
    try {
      // console.log('所划到的词=>', selectedText)
      // const response = await axios.get('https://api.example.com/translate', {
      //   params: { text: selectedText }
      // });
      // translation.value = response.data.translation;
      // translation.value = selectedText;
      translation.value = selectedText.value;
    } catch (error) {
      translation.value = 'Error translating text.';
    }
  } else {
    translation.value = null;
  }
};

const handleClickOutside = (event) => {
  if (!event.target.closest('.translation-popup') && !event.target.closest('.text-action-bar')) {
    translation.value = null;
    showActionBar.value = false;
  }
};

/**
 * 复制选中的文本
 */
const copySelectedText = () => {
  if (selectedText.value) {
    navigator.clipboard.writeText(selectedText.value)
        .then(() => {
          // 可以添加复制成功的提示
          console.log('文本已复制');
          showActionBar.value = false;
        })
        .catch(err => {
          console.error('复制失败:', err);
          showActionBar.value = false;
        });
  }
};

/**
 * 翻译选中的文本
 */
const translateSelectedText = () => {
  if (selectedText.value) {
    // 设置翻译结果弹窗位置
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();

      // 调整弹窗位置，确保在屏幕内
      let left = rect.left + window.scrollX;
      let top = rect.bottom + window.scrollY + 10;

      // 防止弹窗超出屏幕右边界
      if (left + 200 > window.innerWidth) {
        left = window.innerWidth - 220;
      }

      // 防止弹窗超出屏幕下边界
      if (top + 100 > window.innerHeight + window.scrollY) {
        top = rect.top + window.scrollY - 110;
      }

      popupStyle.left = `${left}px`;
      popupStyle.top = `${top}px`;

      // 这里可以调用实际的翻译API，现在暂时显示原文
      translation.value = selectedText.value;
      // 隐藏操作栏
      showActionBar.value = false;
    }
  }
};

/**
 * 移动端_触摸开始事件
 */
const handleTouchStart = (event) => {
  touchStartTime.value = Date.now();
  touchStartX.value = event.touches[0].clientX;
  touchStartY.value = event.touches[0].clientY;
  isLongPress.value = false;
  showActionBar.value = false;

  // console.log("【开始】touchStartX.value===")
  // console.log(touchStartX.value)
  // console.log(touchStartY.value)
  // 清除之前的定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
  }

  // 设置长按定时器
  longPressTimer.value = setTimeout(() => {
    isLongPress.value = true;
    // 启用文本选择
    enableTextSelection();
  }, LONG_PRESS_DURATION);
};

/**
 * 移动端_触摸移动事件
 */
const handleTouchMove = (event) => {
  const touches = event.touches;

  console.log("【移动中】当前触摸点数量：", touches.length);

  // // 遍历所有触摸点
  // for (let i = 0; i < touches.length; i++) {
  //   const touch = touches[i];
  //   console.log(`【触摸点 ${i}】X: ${touch.clientX}, Y: ${touch.clientY}`);
  // }
  if (!isLongPress.value) {
    const moveX = Math.abs(event.touches[0].clientX - touchStartX.value);
    const moveY = Math.abs(event.touches[0].clientY - touchStartY.value);
    // 如果移动距离超过阈值，取消长按
    if (moveX > MOVE_THRESHOLD || moveY > MOVE_THRESHOLD) {
      if (longPressTimer.value) {
        clearTimeout(longPressTimer.value);
        longPressTimer.value = null;
      }
    }
  }
  // 不阻止默认行为，保持滚动功能
};

/**
 * 移动端_触摸结束事件
 */
const handleTouchEnd = (event) => {
  // 获取最后一个触摸点的坐标（changedTouches[0]）
  const endX = event.changedTouches[0].clientX;
  const endY = event.changedTouches[0].clientY;

  console.log("【结束】触摸开始坐标：");
  console.log(touchStartX.value)
  console.log(touchStartY.value)
  // actionBarStyle.top = `40%`;
  // topValue.value = endY/10+'%'
  console.log("【结束】触摸结束坐标：", { endX, endY });


  // 计算触摸移动的总距离（结合 touchStartX 和 touchStartY）
  const moveDistanceX = endX - touchStartX.value;
  const moveDistanceY = endY - touchStartY.value;

  // 清除长按定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
    longPressTimer.value = null;
  }

  // 如果是长按，执行相关逻辑
  if (isLongPress.value) {
    console.log("【结束】这是一个长按事件");

    // 处理长按后的文本选择
    // setTimeout(() => {
    //   handleTextSelection(endY);
    // }, 100);
  } else {
    console.log("【结束】这是一个普通点击或滑动事件");
  }
  console.log('长按事件endY===',endY)
  handleTextSelection();
  isLongPress.value = false;
};


/**
 * 移动端_阻止默认的上下文菜单（长按菜单）
 */
const preventContextMenu = (event) => {
  event.preventDefault();
  return false;
};

/**
 * 启用文本选择
 */
const enableTextSelection = () => {
  const container = document.querySelector('.mobile-text-container');
  if (container) {
    container.style.userSelect = 'text';
    container.style.webkitUserSelect = 'text';
  }
};

/**
 * 处理文本选择
 */
const handleTextSelection = () => {
  const selection = window.getSelection();
  const text = selection.toString().trim();
  console.log('选中的文本===',text)
  if (text && selection.rangeCount > 0) {
    selectedText.value = text;
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    // 计算操作栏在选中文本上方的位置
    let top = rect.top + window.scrollY - 50; // 在选中文本上方50px显示操作栏

    // 防止操作栏超出屏幕上边界
    if (top < window.scrollY + 10) {
      // 如果上方空间不足，则显示在选中文本下方
      top = rect.bottom + window.scrollY + 10;
    }

    // 更新topValue来控制操作栏位置
    const viewportHeight = window.innerHeight;
    const topPercentage = (top / (document.documentElement.scrollHeight || viewportHeight)) * 100;
    // topValue.value = Math.max(0, Math.min(95, topPercentage)) + '%';

    showActionBar.value = true;
  }
};



const emit = defineEmits(['update:translateText'])
watch(selectedText,(newValue, oldValue)=>{
  emit('update:translateText', selectedText.value);
})
onMounted(() => {
  document.addEventListener('click', handleClickOutside);

  // 移动端禁用默认的文本选择
  if (!isDesktop.value) {
    const container = document.querySelector('.mobile-text-container');
    if (container) {
      container.style.userSelect = 'none';
      container.style.webkitUserSelect = 'none';
      container.style.webkitTouchCallout = 'none';
    }
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);

  // 清除定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
  }
});
defineExpose({
  selectedText
})
</script>

<style scoped>
.translation-popup {
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  max-width: 200px;
  word-wrap: break-word;
  background-color: white;
  color: #333;
}

.text-action-bar {
  position: absolute;
  left: 0px;
  top: 98%;
  background: rgba(0, 0, 0, 0.7);
  borderRadius: 4px;
  padding: 0px 10px;
  zIndex: 1001;
  width: 80vw;
  display: flex;
  gap: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
}

.action-button {
  color: white;
  padding: 4px 8px;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}

.mobile-text-container {
  /* 默认禁用文本选择 */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -moz-user-select: none;
  -ms-user-select: none;
  /* 保持触摸滚动 */
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y pan-x; /* 允许平移但禁用其他手势 */
}

/* 当需要选择文本时的样式 */
.mobile-text-container.text-selectable {
  user-select: text;
  -webkit-user-select: text;
}
</style>

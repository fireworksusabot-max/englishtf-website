<template>
  <div v-if="isShow" class="css-1ujp9aw">
    <div class="css-10y7ga0">
      <!--开始-->
      <button @click="onVieoClick" class="css-1jacxi2-Su" data-qa-selector="play-read-aloud"
              type="button">
        <img v-if="isStart" src="@/assets/images/student/icon/video_pause.png" class="tts_icon" />
        <img v-else src="@/assets/images/student/icon/video_start.png" class="tts_icon"/>
      </button>
      <!--倍数-->
      <div data-tracker-format="Article" data-tracker-model="Content">
        <el-dropdown split-button>
          1X
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>1X</el-dropdown-item>
              <!--<el-dropdown-item>1.5X</el-dropdown-item>-->
              <!--<el-dropdown-item>2X</el-dropdown-item>-->
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
      <svg aria-hidden="true" fill="none" height="40" role="img" width="700" xmlns="http://www.w3.org/2000/svg">
        <mask id="HandOptimizedRawReadAloudGraphicLarge_svg__b_:r63:" height="40" maskUnits="userSpaceOnUse" style="mask-type: alpha;" width="700"
              x="0" y="0">
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="6" rx="2" width="4" x="264"
                y="17"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="6" rx="2" width="4" x="648"
                y="17"></rect>
          <rect fill="#fff" height="4" rx="2" width="4" x="256" y="18"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="4" rx="2" width="4" x="640"
                y="18"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="248"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="632"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="14" rx="2" width="4" x="240"
                y="13"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="14" rx="2" width="4" x="624"
                y="13"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="14" rx="2" width="4" x="456"
                y="13"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="232"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="616"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="448"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="480"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="24" rx="2" width="4" x="488"
                y="8"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="496"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="36" rx="2" width="4" x="504"
                y="2"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="26" rx="2" width="4" x="224"
                y="7"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="26" rx="2" width="4" x="608"
                y="7"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="26" rx="2" width="4" x="440"
                y="7"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="26" rx="2" width="4" x="472"
                y="7"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="216"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="600"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="432"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="20" rx="2" width="4" x="464"
                y="10"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="34" rx="2" width="4" x="208"
                y="3"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="34" rx="2" width="4" x="592"
                y="3"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="34" rx="2" width="4" x="424"
                y="3"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="200"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="584"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="416"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="192"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="576"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="408"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="184"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="568"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="320"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="36" rx="2" width="4" x="552"
                y="2"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="328"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="560"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="336"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="344"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="352"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="32" rx="2" width="4" x="360"
                y="4"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="38" rx="2" width="4" x="368"
                y="1"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="32" rx="2" width="4" x="376"
                y="4"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="384"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="392"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="40" rx="2" width="4"
                x="400"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="34" rx="2" width="4" x="176"
                y="3"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="34" rx="2" width="4" x="312"
                y="3"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="26" rx="2" width="4" x="544"
                y="7"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="168"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="304"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="16" rx="2" width="4" x="688"
                y="12"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="6" rx="2" width="4" x="696"
                y="17"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="14" rx="2" width="4" x="536"
                y="13"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="160"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="30" rx="2" width="4" x="296"
                y="5"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="28" rx="2" width="4" x="680"
                y="6"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="6" rx="2" width="4" x="528"
                y="17"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="24" rx="2" width="4" x="152"
                y="8"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="23" rx="2" width="4" x="288"
                y="8"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="24" rx="2" width="4" x="672"
                y="8"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="12" rx="2" width="4" x="520"
                y="14"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="144"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="280"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="664"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="26" rx="2" width="4" x="512"
                y="7"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="136"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="272"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="656"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="8" rx="2" width="4" x="128"
                y="16"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="120"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="16" rx="2" width="4" x="112"
                y="12"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="22" rx="2" width="4" x="104"
                y="9"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="96"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="88"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="18" rx="2" width="4" x="80"
                y="11"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="72"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="14" rx="2" width="4" x="64"
                y="13"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="10" rx="2" width="4" x="56"
                y="15"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="8" rx="2" width="4" x="48"
                y="16"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="6" rx="2" width="4" x="40"
                y="17"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="2" rx="1" width="4" x="32"
                y="19"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="4" rx="2" width="4" x="24"
                y="18"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="4" rx="2" width="4" x="16"
                y="18"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="4" rx="2" width="4" x="8"
                y="18"></rect>
          <rect fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:)" height="6" rx="2" width="4"
                y="17"></rect>
        </mask>
        <g mask="url(#HandOptimizedRawReadAloudGraphicLarge_svg__b_:r63:)">
          <path d="M0 0h700v40H0z" fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__c_:r63:)"></path>
          <path d="M0 0h700v40H0V0Z" fill="url(#HandOptimizedRawReadAloudGraphicLarge_svg__d_:r63:)"></path>
        </g>
        <defs>
          <radialGradient id="HandOptimizedRawReadAloudGraphicLarge_svg__c_:r63:" cx="0" cy="0" gradientTransform="matrix(-474.77024 11.31295 -2.35204 -98.70788 694.495 12.93)"
                          gradientUnits="userSpaceOnUse"
                          r="1">
            <stop offset="0.141" stop-color="#106FF3"></stop>
            <stop offset="1" stop-color="#106FF3" stop-opacity="0"></stop>
          </radialGradient>
          <radialGradient id="HandOptimizedRawReadAloudGraphicLarge_svg__d_:r63:" cx="0" cy="0" gradientTransform="matrix(624.65673 -13.8384 1.44814 65.36806 38.646 26.768)"
                          gradientUnits="userSpaceOnUse"
                          r="1">
            <stop offset="0.197" stop-color="#643DFF"></stop>
            <stop offset="0.384" stop-color="#7B3DFF" stop-opacity="0.38"></stop>
            <stop offset="0.598" stop-color="#25C09B" stop-opacity="0.32"></stop>
          </radialGradient>
          <linearGradient id="HandOptimizedRawReadAloudGraphicLarge_svg__a_:r63:" gradientTransform="rotate(90)">
            <stop stop-color="#fff"></stop>
            <stop offset="50%" stop-color="#fff"></stop>
            <stop offset="50%" stop-color="#fff" stop-opacity="0.62"></stop>
            <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
          </linearGradient>
        </defs>
      </svg>
    </div>
    <!--取消-->
    <div>
      <button @click="onCancel" class="css-12gxv7w-Su" data-qa-selector="close-read-aloud"
              type="button">
        <img src="@/assets/images/student/icon/video_cancel.png" class="tts_cancel_icon"/>
      </button>
    </div>
  </div>
</template>

<script setup>
import {ref} from "vue";
import {ElMessage} from "element-plus";

const emit = defineEmits([ "cancelListen","onListen" ]);
const isStart = ref(true);  // 是否开始
const isShow = ref();              // 是否显示
const word = ref("")
const isPaused = ref(false);  // 判断是否暂停

function onVieoClick(){
  isStart.value = !isStart.value;
  if (isStart.value) {
    // 取消
    emit('cancelListen');
  } else if (!isStart.value){
    // 继续
    emit('onListen');
    // resume();
  }
}
function onCancel(){
  cancel()
  emit('cancelListen');
  isShow.value = false;
}
/**
 * 转为语音
 */
function changeToAudio() {
  if (!word.value) {
    ElMessage.warning("请输入文本");
    return;
  }

  if (isPaused.value) {
    ElMessage.warning("当前语音已暂停,请点击继续!");
    return;
  } else if (window.speechSynthesis.speaking) {
    ElMessage.success("当前已有正在播放的语音!");
    return;
  }
  // 为了防止在暂停状态下转语音，调用前设置继续播放
  window.speechSynthesis.resume();
  // 设置播放
  var textArea = document.getElementById('word');
  var range = document.createRange();
  range.selectNodeContents(textArea);
  var speech = new SpeechSynthesisUtterance();
  speech.text = word.value; // 内容
  speech.lang = "zh-cn"; // 语言
  speech.voiceURI = "Microsoft Huihui - Chinese (Simplified, PRC)"; // 声音和服务
  // eslint-disable-next-line no-irregular-whitespace
  speech.volume = 0.7; // 声音的音量区间范围是​​0​​​到​​1默认是​​1​​
  // eslint-disable-next-line no-irregular-whitespace
  speech.rate = 1; // 语速，数值，默认值是​​1​​​，范围是​​0.1​​​到​​10​​​，表示语速的倍数，例如​​2​​表示正常语速的两倍
  // eslint-disable-next-line no-irregular-whitespace
  speech.pitch = 1; // 表示说话的音高，数值，范围从​​0​​​（最小）到​​2​​​（最大）。默认值为​​1​​。
  window.speechSynthesis.speak(speech);
  var highlight = document.createElement('span');
  highlight.style.backgroundColor = 'red';
  range.surroundContents(highlight);
}

// 暂停
function pause() {
  isPaused.value = true;
  window.speechSynthesis.pause();
}

// 继续
function resume() {
  isPaused.value = false;
  window.speechSynthesis.resume();
}

// 取消
function cancel() {
  window.speechSynthesis.cancel();
}

function getvoice() {
  console.log(window.speechSynthesis.getVoices());
}

function goBack() {
  this.$router.push({path: "/entry"})
}
defineExpose({ isShow,cancel })
</script>

<style scoped>
.css-1ujp9aw{
  border: #c4c2c2 1px solid;
  -webkit-font-smoothing: antialiased;
  text-rendering: auto;
  --angelou-global-nav-height-1: 64px;
  --angelou-global-layout-bottom-offset-2: 0;
  --ck-border-radius: 4px;
  font-family: Circular,Helvetica,Arial,sans-serif;
  font-size: 1rem;
  line-height: 1.375rem;
  box-sizing: border-box;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  justify-content: space-between;
  padding: 10px 40px;
  height: 80px;
}
.css-10y7ga0{
  -webkit-font-smoothing: antialiased;
  text-rendering: auto;
  --angelou-global-nav-height-1: 64px;
  --angelou-global-layout-bottom-offset-2: 0;
  --ck-border-radius: 4px;
  font-family: Circular,Helvetica,Arial,sans-serif;
  font-size: 1rem;
  line-height: 1.375rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-sizing: border-box;
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  padding: 0px 20px;
  gap: 16px;
}
.css-1jacxi2-Su{
  width: 35px;
  height: 35px;
  cursor: pointer;
}
.tts_icon{
  width: 100%;
}
.tts_cancel_icon{
  width: 25px;
  height: 25px;
}
</style>

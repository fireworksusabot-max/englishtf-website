<!--系统单词编辑卡-->
<template>
  <div>
    <el-dialog v-model="isOpenDialog" :title="dialogTitle"  width="90vw" custom-class="dialog-class">
      <el-row>
        <!--左边-START-->
        <el-col :span="12">
          <el-card>
            <el-row>
              <el-col class="card_title_col"><span class="card_title_text">编辑区</span></el-col>
              <el-divider class="card_title_driver"/>
            </el-row>
            <el-scrollbar style="height: 78vh">
              <el-row v-for="(item1, index1) in wordEditList" :key="index1">
                <el-col :span="24" class="my_list">
                  <!--1.单词title-->
                  <el-row class="title my_text">
                    <template v-if="isEditedStatus">
                      <el-col :span="14"><el-input class="title_word" :value="extractBeforeColon(item1.meta.id)">{{ extractBeforeColon(item1.meta.id) }}</el-input></el-col>
                      <el-col :span="10"><el-input v-model="item1.fl" class="title_fl" /></el-col>
                    </template>
                   <template v-if="!isEditedStatus">
                     <el-col :span="14"><span class="title_word">{{ extractBeforeColon(item1.meta.id) }}</span></el-col>
                     <el-col :span="10"><span class="title_fl">{{ item1.fl }}</span></el-col>
                   </template>
                  </el-row>
                  <!--2.解释-->
                  <el-row v-if="item1.shortdef" class="explain my_text">
                    <el-col :span="24">
                      <el-row><h2 class="my-block-text">释义:</h2></el-row>
                      <el-divider class="my_driver"/>
                      <template v-if="isEditedStatus">
                        <el-row v-for="(item2,index2) in item1.shortdef" :key="index2" class="my_explain_text">
                          <el-col :span="1"><span>{{ index2 + 1 }}.&nbsp;</span></el-col>
                          <el-input class="edit_input_span" v-model="item1.shortdef[index2]" :placeholder="'请输入解释 ' + (index2 + 1)" clearable ></el-input>
                          <!--<el-col :span="22"><span class="">{{ item2 }}</span></el-col>-->
                        </el-row>
                      </template>
                      <template v-if="!isEditedStatus">
                        <el-row v-for="(item2,index2) in item1.shortdef" :key="index2" class="my_explain_text">
                          <el-col :span="1"><span>{{ index2 + 1 }}.&nbsp;</span></el-col>
                          <el-col :span="22"><span class="">{{ item2 }}</span></el-col>
                        </el-row>
                      </template>
                    </el-col>
                  </el-row>
                  <el-divider class="my_driver"/>
                  <!--3.短语-->
                  <el-row v-if="item1.meta.stems" class="phrases">
                    <el-col :span="24">
                      <el-row><h2 class="my-block-text">短语:</h2></el-row>
                      <el-divider class="my_driver"/>
                      <el-row v-for="(item2, index2) in item1.meta.stems" :key="index2">
                        <el-col :span="24">
                          <template v-if="isEditedStatus">
                            <el-input class="edit_input_span" v-model="item1.meta.stems[index2]" :placeholder="'请输入短语 ' + (index2 + 1)"></el-input>
                          </template>
                          <template v-if="!isEditedStatus">
                            <div class="english-phrase">{{ item2 }}</div>
                          </template>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                  <!--4.例句-->
                  <el-row v-if="item1.quotes" class="sentences">
                    <el-col :span="24">
                      <el-row><h3 class="my-block-text">例句:</h3></el-row>
                      <el-divider class="my_driver"/>
                      <el-row v-for="(item, index) in item1.quotes" v-if="item1.quotes" class="sentence-row">
                        <el-col :span="24" class="sentence">
                          <div class="sentence-content">
                            <div class="vertical-line"></div>
                            <div class="text-content">
                              <el-row class="text_sentence_content">
                                <div class="english-text" v-html="formateText(item.t)"></div>
                              </el-row>

                              <el-row class="author_sentence_content">
                                — {{ item.aq.auth }},<span v-html="formateText(item.aq.source)"></span>,{{
                                  item.aq.aqdate
                                }}
                              </el-row>
                            </div>
                          </div>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                </el-col>
              </el-row>
            </el-scrollbar>
          </el-card>
        </el-col>
        <!--左边-END-->

        <!--右边-START-->
        <el-col :span="12">
          <el-card>
            <el-row>
              <el-col class="card_title_col"><span class="card_title_text">预览区</span></el-col>
              <el-divider class="card_title_driver"/>
            </el-row>
            <el-scrollbar style="height: 78vh">
              <el-row v-for="(item1, index1) in wordList" :key="index1">
                <el-col :span="24" class="my_list">
                  <!--1.单词title-->
                  <el-row class="title my_text">
                    <el-col :span="14"><span class="title_word">{{ extractBeforeColon(item1.meta.id) }}</span></el-col>
                    <el-col :span="10"><span class="title_fl">{{ item1.fl }}</span></el-col>
                  </el-row>
                  <!--2.解释-->
                  <el-row v-if="item1.shortdef" class="explain my_text">
                    <el-col :span="24">
                      <el-row><h2 class="my-block-text">释义:</h2></el-row>
                      <el-divider class="my_driver"/>
                      <el-row v-for="(item2,index2) in item1.shortdef" :key="index2" class="my_explain_text">
                        <el-col :span="1"><span>{{ index2 + 1 }}.&nbsp;</span></el-col>
                        <el-col :span="22"><span class="">{{ item2 }}</span></el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                  <el-divider class="my_driver"/>
                  <!--3.短语-->
                  <el-row v-if="item1.meta.stems" class="phrases">
                    <el-col :span="24">
                      <el-row><h2 class="my-block-text">短语:</h2></el-row>
                      <el-divider class="my_driver"/>
                      <el-row v-for="(item2, index2) in item1.meta.stems" :key="index2">
                        <el-col :span="24">
                          <div class="english-phrase">{{ item2 }}</div>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                  <!--4.例句-->
                  <el-row v-if="item1.quotes" class="sentences">
                    <el-col :span="24">
                      <el-row><h3 class="my-block-text">例句:</h3></el-row>
                      <el-divider class="my_driver"/>
                      <el-row v-for="(item, index) in item1.quotes" v-if="item1.quotes" class="sentence-row">
                        <el-col :span="24" class="sentence">
                          <div class="sentence-content">
                            <div class="vertical-line"></div>
                            <div class="text-content">
                              <el-row class="text_sentence_content">
                                <div class="english-text" v-html="formateText(item.t)"></div>
                              </el-row>

                              <el-row class="author_sentence_content">
                                — {{ item.aq.auth }},<span v-html="formateText(item.aq.source)"></span>,{{
                                  item.aq.aqdate
                                }}
                              </el-row>
                            </div>
                          </div>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                </el-col>
              </el-row>
            </el-scrollbar>
          </el-card>
        </el-col>
        <!--右边-END-->

      </el-row>
    </el-dialog>
  </div>
</template>

<script setup>

const wordList = ref([])
const wordEditList = ref([])
const isOpenDialog = ref(false);            // 是否打开Dialog表单
const dialogBtnTxt = ref('')
const dialogTitle = ref('')
const isEditedStatus = ref(true)

function initGetWordList(value) {
  wordList.value = value;
  wordEditList.value = value;
  console.log("initGetWordList===")
  console.log(wordList.value)
}

// 使用正则表达式提取 ':' 前的部分
function extractBeforeColon(str) {
  const match = str.match(/^(.*?):/);
  return match ? match[1] : str; // 如果匹配成功，返回 ':' 前的部分；否则返回原始字符串
}

// 格式化文本
function formateText(text) {
  // 处理 {qword} 标签  =>  加粗斜体
  text = text.replace(/{qword}(.*?){\/qword}/g, (match, p1) => {
    return `<strong><em>${p1}</em></strong>`;
  });

  // 处理 {it} 标签   =>  斜体
  text = text.replace(/{it}(.*?){\/it}/g, (match, p1) => {
    return `<em>${p1}</em>`;
  });
  return text;
}

/**
 * 表单重置
 * @param dialogTitleValue        dialog标题
 * @param dialogBtnTxtValue       dialog按钮
 * @param isOpenDialogValue       是否打开dialog
 * @param wordListValue           单词卡片列表
 */
function onDialogValue(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue,
                       wordListValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value = dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  wordList.value = wordListValue;
  wordEditList.value = wordListValue;
}

defineExpose({
  onDialogValue
})
</script>

<style lang="scss" scoped>

:deep(.el-dialog__body) {
  padding: 2px !important;
}
// 加粗字体
.my-block-text {
  font-weight: bold;
}

.my_list {
  //margin: 0 !important;
  //padding: 0 !important;
  margin-top: 10px;
  margin-bottom: 10px;
}

.my_text {
  display: flex;
  justify-content: center;
  align-items: center; /*垂直居中*/
}

.my_card {
  margin: 0;
  padding: 0;
}



:deep(.el-card__body) {
  padding: 0 4px 0 4px !important;
  margin: 0 0 4px 0 !important;
}

// 英文文本
.english-text {
  font-family: 'Arial', sans-serif; /* 使用适合英文的字体 */
  line-height: 1.5; /* 调整行高 */
  letter-spacing: 0.2px; /* 轻微增加字母间距，提高可读性 */
}

.english-phrase {
  font-family: 'Georgia', 'Times New Roman', serif; /* 使用衬线字体，适合阅读 */
  font-size: 18px; /* 适中的字体大小 */
  line-height: 1.5; /* 行高设置为字体大小的1.5倍 */
  color: #333; /* 深灰色文字，不要太黑以减少视觉疲劳 */
  letter-spacing: 0.3px; /* 轻微增加字母间距 */
  word-spacing: 1px; /* 适当增加单词间距 */
  text-align: left; /* 左对齐文本 */
  max-width: 700px; /* 限制最大宽度，提高长句的可读性 */
  //margin: 0 auto; /* 如果需要居中显示 */
  //padding: 0px 0; /* 上下添加一些内边距 */
}

/* 如果短语中有强调的部分 */
.english-phrase em {
  font-style: italic;
}

.english-phrase strong {
  font-weight: 600; /* 使用稍微轻一点的粗体 */
}

/* 如果有多个短语，可以为它们之间添加间距 */
.english-phrase + .english-phrase {
  margin-top: 20px;
}

/* 响应式设计：在小屏幕上调整字体大小 */
@media (max-width: 768px) {
  .english-phrase {
    font-size: 18px;
    line-height: 1.4;
  }
}

/*1.单词title*/
.title {
  // 源单词
  .title_word {
    font-size: 1.8rem;
    font-weight: bold;
    color: #333;
  }

  .title_fl {
    font-size: 1.2rem;
    color: #133F59;
  }
}

// 2.释义
.explain {
  margin-top: 10px;
  //
  .index_num {
  }

  .my_explain_text {
    font-size: 18px;
  }
}

// 3.短语
.phrases {
  margin-top: 10px;
}

// 4.例句
.sentences {
  margin-top: 10px;

  .sentence-row {
    margin-bottom: 20px; /* 根据需要调整间距 */
  }

  .sentence {
    display: flex;
  }

  .sentence-content {
    display: flex;
    width: 100%;
  }

  .vertical-line {
    width: 0%; /* 相当于 span="1" */
    display: flex;
    align-items: stretch;
    justify-content: center;
    border-right: 2px solid #e0e0e0; /* 使用边框代替文本 */
  }

  .text-content {
    //width: 95.833%; /* 相当于 span="23" */
    padding-left: 10px; /* 为了美观，可以根据需要调整 */
    // 段子的详细内容
    .text_sentence_content {
      margin-bottom: 5px;

    }

    // 段子的作者
    .author_sentence_content {
      font-size: 14px;
      color: #a1a1a1;
    }
  }

  .sentence {
    margin: 5px 0 5px 0;
  }
}

.my_driver {
  margin-top: 2px;
  margin-bottom: 10px;
  padding: 0;
}

:deep(.el-dialog){
  .el-dialog__header{
    padding: 16px ;
  }
  .el-dialog__header + .el-dialog__body{
    padding: 0;
    margin: 0 10px 10px 10px;
  }
  .el-dialog__body{
    padding: 0 ;
    margin: 0 0 10px 0;
  }
  .main{
  }
}

.article_right_fix {
  //position: fixed;
  //top: 25vh;
  //right: 0;
  //width: 25vw;
  overflow-y: auto;
  max-height: 100vh;
}

.single-line-text .cell {
  white-space: nowrap;       /* 强制文本在一行显示 */
  overflow: hidden;          /* 超出部分隐藏 */
  text-overflow: ellipsis;   /* 超出部分用省略号表示 */
}

.card_title_col {
  display: flex;
  justify-content: center;
}
.card_title_text {
  color: #1c84c6;
  font-size: 1.2rem;
  text-align: center;
  margin-top: 4px;
}
.card_title_driver {
  margin: 8px 0 8px 0;
  //padding: 2px 0 2px 0;
}

.edit_input_span {
  font-size: 16px;
}
</style>

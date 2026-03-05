<!--教师-文章-Assign-任务Card-->
<template>
  <el-drawer
      :size="isMobile ? '90%' : isTablet ? '70%' : '30%'"
      v-model="isOpenDialog" class="floating-card" @close="onCancel">
    <template #header>
      <el-row>
        <el-col :span="2"><img height="20" src="@/assets/images/teacher/Assign.png"/></el-col>
        <el-col :span="20"><span>Assignment builder</span></el-col>
      </el-row>
    </template>
    <el-card shadow="hover" class="scrollable-card">
      <!--内容-START-->
      <el-row class="content_row">
        <el-col :span="24">
          <el-row><span class="content_title">任务名称</span></el-row>
          <el-row>
            <el-input v-model="form.taskName"/>
          </el-row>
        </el-col>
      </el-row>
      <el-row class="content_row">
        <el-col :span="24">
          <el-row><span class="content_title">任务描述</span></el-row>
          <el-row>
            <div>
              <Editor v-model="form.taskDescription" :min-height="92"/>
            </div>
          </el-row>
        </el-col>
      </el-row>
      <!--内容-END-->

      <!--AI出题-START-->
      <el-row class="content_row">
        <el-col :span="24">
          <el-row style="margin: 8px 0 5px 0">
            <el-col :span="8"><span class="content_title">文章题目</span></el-col>
            <el-col :span="16">
              <el-button type="danger" size="small" @click="onResetQuestion"><el-icon><ChromeFilled /></el-icon>重置为默认题目</el-button>
              <el-button v-if="!isOnEditStatus" type="primary" size="small" @click="onHandleEditQuestion"><el-icon><EditPen /></el-icon>题目详情</el-button>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24" class="ai_area">
              <div>

                <el-row v-for="(editItem, editIndex) in editQuestionFormValue" :key="editIndex">
                  <el-col :span="24"  class="custom-area">
                    <!--题目-->
                    <el-row class="custom-input-textarea">
                      <!--<el-input v-if="isOnEditStatus"  type="textarea" v-model="editItem.questionStem" :autosize="true" />-->
                      <!--<span class="question_title" v-if="!isOnEditStatus">{{editItem.questionStem}}</span>-->
                      <span>{{editIndex+1}}. </span>
                      <span class="question_title" v-if="!isOnEditStatus" v-html="editItem.questionStem"></span>
                    </el-row>
                    <!--选项-->
                    <el-row  class="custom-input-textarea" v-for="(item2, questionIndex) in editItem.options" :key="questionIndex">
                      <!--<el-input v-if="isOnEditStatus" v-model="editItem.options[questionIndex]" type="textarea" :autosize="true" />-->
                      <span v-if="!isOnEditStatus" class="question_txt">
                        <span>{{ String.fromCharCode(65 + questionIndex) }}.</span>
                        <span>{{editItem.options[questionIndex]}}</span>
                      </span>
                    </el-row>
                    <!--<el-divider />-->
                    <!-- &lt;!&ndash;答案&ndash;&gt;-->
                    <!--<el-row>-->
                    <!--  <el-input v-if="isOnEditStatus" v-model="editItem.answer" type="textarea" :autosize="true" />-->
                    <!--  <span v-if="!isOnEditStatus" class="question_txt">{{editItem.answer}}</span>-->
                    <!--</el-row>-->
                  </el-col>
                </el-row>

                <!--<el-row v-if="!isOnEditStatus" class="ai_area_card"  v-for="(item1, index1) in aiQuestionStore.aiQuestion.questions" :key="index1">-->
                <!--  <el-col :span="24">-->
                <!--    <el-row><span class="question_title">{{item1.questionStem}}</span></el-row>-->
                <!--    <el-row v-for="(item2, index2) in item1.options" :key="index2">-->
                <!--      <span class="question_txt">{{item2}}</span>-->
                <!--    </el-row>-->
                <!--  </el-col>-->
                <!--</el-row>-->
              </div>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
      <!--AI出题-END-->

      <!-- 任务头像-START -->
      <el-row class="content_row">
        <el-col :span="24">
          <el-row><span class="content_title">任务头像</span></el-row>
          <el-row>
            <TaskAvatar/>
          </el-row>
          <!--<el-row v-if="!isShowAvatarCompose">-->
          <!--  <el-col :span="8">-->
          <!--    <el-avatar :size="100" :src="defAva"/>-->
          <!--  </el-col>-->
          <!--  <el-col :span="16" class="avatar_description_col">-->
          <!--    <el-row style="color: #1c84c6; cursor: pointer"><span class="avatar_description_txt">点击修改头像</span></el-row>-->
          <!--    <el-row><span class="avatar_description_txt">支持jpg/jpeg/gif/png格式,建议单张图片不超过4M</span></el-row>-->
          <!--  </el-col>-->
          <!--</el-row>-->
          <!--<el-row>-->
          <!--  <UserAvatar ref="userAvatarCompose"/>-->
          <!--</el-row>-->
        </el-col>
      </el-row>
      <!-- 任务头像-END -->

      <!-- Assign按钮-START -->
      <el-row :justify="'space-around'">
        <el-col :span="6"><el-button @click="onCancel">关闭</el-button></el-col>
        <el-col :span="6"><el-button type="primary" @click="onSaveTaskDraft">保存草稿</el-button></el-col>
      </el-row>
      <!-- Assign按钮-END -->

    </el-card>
  </el-drawer>

  <!-- 自定义编辑题目_START -->
    <AIQuestionDraw ref="editQuestionDraw" />
  <!-- 自定义编辑题目_END -->

</template>

<style lang="scss" scoped>
.custom-title {
  white-space: normal; /* 允许文本换行 */
  word-wrap: break-word; /* 超出时换行 */
  overflow-wrap: break-word; /* 在长单词或 URL 时换行 */
}

.assign_builder {
  position: fixed;
  top: 150px;
  right: 0px;
  width: 280px;
  //height: 85px;
  z-index: 1000;
}

.floating-card {
  width: 100%;
  height: 100vh; /* 占满整个视口高度 */
  max-height: 100vh;
}

:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
}

:deep(.el-card__body) {
  padding: 0 !important;
}

/* 新增：让 el-card 内容区域可滚动 */
.scrollable-card {
  overflow-y: auto; /* 卡片内容溢出时垂直滚动 */

  /* 设置 el-card 内边距为 0 */
  :deep(.el-card__body) {
    padding: 0;
  }

  /* 自定义滚动条样式（可选） */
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

.card_title_row {
  cursor: pointer;
}

.assign_builder_icon {
  display: flex;
  /*justify-content: center; !* 水平居中 *!*/
  align-items: center; /* 垂直居中（如果需要） */
}

.assign_builder_title {
  font-size: 25px;
  font-weight: bolder;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中（如果需要） */
  flex-direction: column; /* 按列排列，h2 一个在另一个下方 */
  text-align: center; /* 文本内容居中 */
}
.content_row {
  margin: 10px 0 10px 0;
}

.content_title {
  font-weight: bold;
  margin: 5px 0 5px 0;
}

.ai_area {
  //padding: 5px;

  .ai_area_card {
    background-color: #efeded;
    margin: 0 0 20px 0;
    padding: 0;

    .question_title {
      font-weight: bold;
      font-size: 17px;
    }

    .question_txt {
      margin: 5px 0 5px 0;
    }
  }
}

// 头像描述col
.avatar_description_col {
  padding-left: 5px;
  padding-top: 30px;
}

// 头像描述文本
.avatar_description_txt {
  font-size: 12px;
}

// 题目框样式
.custom-area {
  border-radius: 5px;
  padding: 0 2px 0 2px;
  border: 1px solid #cbcbcb;
  margin: 4px 0 4px 0;
  background-color: #e8e8e8;
}
// 文本输入框样式
.custom-input-textarea {
  //border-radius: 5px;
  font-size: 14px;
  margin: 10px 0 10px 0;
  //padding: 10px;
  //border: 1px solid #dcdfe6;
}
</style>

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

import Editor from '@/components/Editor/index.vue';
import UserAvatar from '@/components/Avatar/index.vue';
import {CaretRight} from '@element-plus/icons-vue';
import {defineEmits, ref} from 'vue';
import useAIQuestionStore from "@/store/modules/aiQuestion.js";
import defAva from '@/assets/images/profile.jpg'
import TaskAvatar  from '@/views/teacher/articleInfo/assignBuilder/taskAvatar.vue';
import useTaskDraftStore from "../../../../store/modules/taskDraft.js";
import {addTaskDraft} from "../../../../api/task/taskDraftController.js";
import {ElMessage, ElMessageBox} from "element-plus";
import AIQuestionDraw  from '@/views/teacher/AIQuestion/index.vue'
import {getArticleInfo} from "../../../../api/article/articleInfo.js";
import {getAssignmentAiQuestions} from "../../../../api/aiQuestion/AIQuestionController.js";
import {useRouter} from 'vue-router'

const isShowAvatarCompose = ref(false);
const aiQuestionStore = useAIQuestionStore();
const taskDraftStore = useTaskDraftStore();
const aiQuestion = aiQuestionStore.aiQuestion;
// 父组件方法
const onFatherShowBuilderCard = defineEmits(["onShowBuilderCard"]);
// const questionList = ref([
//   {
//     id: 0,
//     title: "What event is described in this section?",
//     questions: [
//       "A. Donald Trump was impeached by the House of Representatives.",
//       "B. Kamala Harris won the presidential election.",
//       "C. Donald Trump was elected to another term as President.",
//       "D. Donald Trump survived two assassination attempts.",
//     ]
//   },
//   {
//     id: 1,
//     title: "What historical achievement did Donald Trump accomplish according to this section?",
//     questions: [
//       "A. He was the first president to survive an attack on the U.S. Capitol.",
//       "B. He was the first president to announce a candidacy from Mar-a-Lago.",
//       "C. He was the first president to be impeached twice.",
//       "D. He became the first president since Grover Cleveland to lose and then win the office again four years later.",
//     ]
//   },
//   {
//     id: 2,
//     title: "What changes did Trump promise to make if elected for another term?",
//     questions: [
//       "A. Mass deportation of undocumented migrants and imposing tariffs on foreign goods.",
//       "B. Reducing taxes for the wealthy and increasing military spending.",
//       "C. Increasing foreign aid and promoting renewable energy.",
//       "D. Expanding healthcare coverage and improving education systems.",
//     ]
//   },
// ]);
const activeNames = ref(['1'])
const handleChange = (val) => {
  // console.log(val)
}
const isOpenDialog = ref(false);
const userAvatarCompose = ref();
const form = ref({
  taskName: "",
  taskDescription: "",
  taskAvatar: "",
  articleId: "",
  questionList: ""
});
const isOnEditStatus = ref(false);
const editQuestionFormValue = ref([]);
const editQuestionDraw = ref();
const router = useRouter()

editQuestionFormValue.value = aiQuestionStore.aiQuestion.questions;

watch(
    () => aiQuestionStore.aiQuestion.questions,
    (newAvatar) => {
      editQuestionFormValue.value = newAvatar
    },
    { immediate: true } // 立刻触发一次
);

/** 编辑题目 */
function onHandleEditQuestion() {
  // editQuestionDraw.value.openDraw(true, aiQuestionStore.aiQuestion.questions)
  editQuestionDraw.value.openDraw(true)
}

/** 保存草稿 */
function onSaveTaskDraft() {
  form.value.questionList = editQuestionFormValue.value
  form.value.articleId = aiQuestionStore.aiQuestion.sourceArticleId
  form.value.taskAvatar = taskDraftStore.taskDraft.taskAvatar

  addTaskDraft(form.value).then(res=>{
    if (res.code === 200) {
      ElMessage.success(res.msg+"；请到[我的空间]-[班级任务草稿]查看~")
      ElMessageBox.confirm(
          '操作成功，是否立即查看？',
          '提示',
          {
            confirmButtonText: '是',
            cancelButtonText: '否',
            type: 'success',
          }
      ).then(() => {
        // 点击"是"跳转
        const resolvedRoute = router.resolve('/teacher/mySpace/taskDraftManage');
        window.open(resolvedRoute.href);
      })
      .catch(() => {
        // 点击"否"不执行操作
      })
    } else {
      ElMessage.error(res.msg)
    }
  })
}
/** 重置为系统问题 */
function onResetQuestion() {
  const initQuestionsValue = aiQuestionStore.aiQuestion
  const AIQuestionQueryReq = ref({
    'id':initQuestionsValue.id,
    'sourceArticleId':initQuestionsValue.sourceArticleId
  })
  getAssignmentAiQuestions(AIQuestionQueryReq.value).then(res => {
    if (res.code === 200) {
      aiQuestionStore.setAIQuestion(res.data)
      editQuestionFormValue.value = JSON.parse(JSON.stringify(aiQuestionStore.aiQuestion.questions));
      ElMessage.success('已重置为默认题目')
    }
  })
}

// 提取字母部分（如 "A."）
function getLetterPrefix(optionText) {
  const match = optionText.match(/^([A-Za-z]\.)/); // 匹配字母+点的部分
  return match ? match[0] : "";
}

// 获取选项的内容部分（例如 "10 years"）
function getOptionContent(optionText) {
  const match = optionText.match(/^([A-Za-z]\.)\s*(.*)/); // 匹配字母+点后面的内容
  return match ? match[2] : "";
}

/** 取消 */
function onCancel() {
  isOnEditStatus.value = false;
  isOpenDialog.value = false;
  // 显示BuilderCard
  onFatherShowBuilderCard('onShowBuilderCard');
}
/**
 * 表单重置
 * @param isOpenDialogValue     是否打开dialo
 */
function openDialog(isOpenDialogValue) {
  isOpenDialog.value = isOpenDialogValue;
}

defineExpose({
  openDialog
})

</script>



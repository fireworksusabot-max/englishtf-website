<!--修改任务草稿信息对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body
             :width="isDesktop? '50vw':(isTablet? '90vw':'96vw')" @close="onCancel">
    <el-steps style="max-width: 100vw" :active="activeStep" align-center>
      <el-step title="任务简介"  />
      <el-step title="文章问题"  />
      <!--<el-step title="任务操作"  />-->
    </el-steps>

    <!--非移动端_任务简介-START-->
    <el-form v-if="!isMobile && isShowFormStep1" ref="typeRef" :model="articleDraftForm" :rules="rules" label-width="80px">
      <el-form-item label="任务名称" label-width="120" prop="className">
        <el-input v-model="articleDraftForm.taskName" placeholder="请输入任务名称(限25个字)"/>
      </el-form-item>
      <el-form-item label="任务描述" label-width="120" prop="className">
        <Editor v-model="articleDraftForm.taskDescription" :min-height="92"/>
      </el-form-item>
      <el-form-item label="任务头像" label-width="120" prop="classAvatar">
        <div style="width: 100%;">
          <el-row>
            <el-col :span="24">
              <TaskAvatar/>
            </el-col>
          </el-row>
        </div>
      </el-form-item>
      <!--<el-form-item  label="开始时间" label-width="120" prop="beginDate">-->
      <!--  <el-date-picker-->
      <!--      v-model="articleDraftForm.beginDate"-->
      <!--      type="datetime"-->
      <!--      placeholder="选择任务开始时间"-->
      <!--      format="YYYY-MM-DD HH:mm:ss"-->
      <!--      date-format="MMM DD, YYYY"-->
      <!--      time-format="HH:mm"-->
      <!--      clearable="true"-->
      <!--  />-->
      <!--</el-form-item>-->
      <!--<el-form-item  label="结束时间" label-width="120" prop="endDate">-->
      <!--  <el-date-picker-->
      <!--      v-model="articleDraftForm.endDate"-->
      <!--      type="datetime"-->
      <!--      placeholder="选择任务开始时间"-->
      <!--      format="YYYY-MM-DD HH:mm:ss"-->
      <!--      date-format="MMM DD, YYYY"-->
      <!--      time-format="HH:mm"-->
      <!--      clearable="true"-->
      <!--  />-->
      <!--</el-form-item>-->
    </el-form>
    <!--非移动端_任务简介-END-->

    <!--移动端_任务简介-START-->
    <el-form v-if="isMobile && isShowFormStep1" ref="typeRef" :model="articleDraftForm" :rules="rules" label-width="80px">
      <el-row><span class="mobile-font-label">任务名称:</span></el-row>
      <el-row>
        <el-col :span="24"><el-input v-model="articleDraftForm.taskName" placeholder="请输入任务名称(限25个字)"/></el-col>
      </el-row>
      <el-row><span class="mobile-font-label">任务描述:</span></el-row>
      <el-row>
        <el-col :span="24"><Editor v-model="articleDraftForm.taskDescription" :min-height="92"/></el-col>
      </el-row>
      <el-row><span class="mobile-font-label">任务头像:</span></el-row>
      <el-row><el-col :span="24"><TaskAvatar/></el-col></el-row>
    </el-form>
    <!--移动端_任务简介-END-->

    <!--文章问题-START-->
    <!--<ArticleQuestionForm ref="articleQuestionForm"/>-->
    <div class="article_question_form" v-if="isArticleQuestionShow">
      <el-row>
        <el-col>
          <el-switch v-model="isEdit"/>
          <span class="isEdit_span"> 是否处于编辑状态</span>
        </el-col>
      </el-row>
      <el-row class="ai_area_card"  v-for="(editItem, editIndex) in articleDraftForm.questionList" :key="editIndex">
        <el-col :span="24">
          <el-row>
            <el-input v-if="isEdit"  class="question_title" v-model="editItem.questionStem" />
            <span v-if="!isEdit" class="question_title">{{editItem.questionStem}}</span>
          </el-row>
          <el-row v-for="(item2, questionIndex) in editItem.options" :key="questionIndex">
            <el-input v-if="isEdit" class="question_txt" v-model="editItem.options[questionIndex]" :key="index2"/>
            <span v-if="!isEdit" class="question_txt">{{editItem.options[questionIndex]}}</span>
          </el-row>
        </el-col>
      </el-row>
    </div>
    <!--文章问题-END-->

    <template #footer>
      <div v-if="isShowFormStep1" class="dialog-footer">
        <el-button @click="onNext" type="primary">下一步</el-button>
      </div>
      <div v-if="isShowFormStep2" class="dialog-footer">
        <el-button @click="onPre">上一步</el-button>
        <el-button @click="onSaveDraft" type="primary">保存草稿</el-button>
      </div>
    </template>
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
import TaskAvatar  from './taskAvatar.vue';
import {editTaskDraft, getTaskDraft} from "../../../../api/task/taskDraftController.js";
import useTaskDraftStore from "../../../../store/modules/taskDraft.js";


const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const articleDraftForm = ref({
  id: "",
  taskName: "",
  taskDescription: "",
  taskAvatar: "",
  articleId: "",
  questionList: []
});    // 班级任务form
const taskId = ref();             // 班级任务Id
const activeStep = ref(1);
const isShowFormStep1 = ref(true);  // 是否显示Step1 From
const isShowFormStep2 = ref(false);  // 是否显示Step2 From
const isArticleQuestionShow = ref(false);
const isEdit = ref(false);
const questionListForm = ref([]);
const taskDraftStore = useTaskDraftStore();
const emit = defineEmits();
/** 初始化状态 */
function initShowFormStep() {
  isShowFormStep1.value = false;
  isShowFormStep2.value = false;
  isArticleQuestionShow.value = false;
}
// 监听active的变化
watch(activeStep, (newVal) => {
  switch (newVal) {
    case 1: {
      initShowFormStep();
      isShowFormStep1.value = true;
      break;
    } case 2: {
      initShowFormStep();
      isShowFormStep2.value = true;
      isArticleQuestionShow.value = true;
      break;
    }
  }
});

/** 上一步 */
function onPre() {
  activeStep.value--;
}

/** 下一步 */
function onNext() {
  activeStep.value++;
}

/** 取消 */
function onCancel() {
  initShowFormStep();
  isShowFormStep1.value = true;
  activeStep.value = 1;
  isOpenDialog.value = false;
}

/** 保存草稿 */
function onSaveDraft() {
  articleDraftForm.value.taskAvatar = taskDraftStore.taskDraft.taskAvatar
  editTaskDraft(articleDraftForm.value).then(res=>{
    if (res.code === 200) {
      emit('refreshDraftList');
      ElMessage.success(res.msg)
      isOpenDialog.value = false;
    } else {
      ElMessage.error(res.msg)
    }
  })
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param dialogBtnTxtValue     按钮标题
 * @param isOpenDialogValue     是否打开dialog
 * @param articleDraftFormValue    班级任务form
 */
function reset(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue, articleDraftFormValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value= dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  articleDraftForm.value = articleDraftFormValue;
  taskId.value = articleDraftFormValue.id;
}
defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
.mobile-font-label {
  padding: 8px 0 8px 0;
  font-weight: bold;
  font-size: 14px;
}
.article_question_form {
  border: 1px solid #b9b8b8;
  padding: 5px;

.ai_area_card {
  background-color: #efeded;
  margin: 10px 0 0 0;
  padding: 0;

.question_title {
  font-weight: bold;
  font-size: 17px;
}


}
}
.question_txt {
  font-size: 16px;
  margin: 5px 0 5px 0;
}
</style>

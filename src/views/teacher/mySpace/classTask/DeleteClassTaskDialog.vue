<!--删除任务信息对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body width="50vw" @close="onCancel">
   <!--<el-row></el-row>-->
   <el-row>
     <span>确定要删除任务 <span style="color: #f50006;font-weight: bold">{{classTaskForm.taskName}}</span> 吗？</span>
   </el-row>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button @click="onDeleteTask" type="primary">{{dialogBtnTxt}}</el-button>
      </div>
    </template>
  </el-dialog>

</template>

<script setup>
import {ElMessage} from "element-plus";
import TaskAvatar  from './taskAvatar.vue';
import {editTaskInfo, getTaskInfo} from "@/api/task/taskInfoController.js";
import useTaskInfoStore from "@/store/modules/taskDraft.js";
import {deleteTaskPublish} from "../../../../api/task/taskPublishController.js";
import {deleteTaskInfo} from "../../../../api/task/taskInfoController.js";

const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const classTaskForm = ref({
  id: "",
  taskName: "",
  taskDescription: "",
  taskAvatar: "",
  articleId: "",
  questionList: []
});    // 班级任务form
const emit = defineEmits();

/** 取消 */
function onCancel() {
  classTaskForm.value = {
    id: "",
    taskName: "",
    taskDescription: "",
    taskAvatar: "",
    articleId: "",
    questionList: []
  };
  isOpenDialog.value = false;
}

/** 删除任务 */
function onDeleteTask() {
  deleteTaskInfo(classTaskForm.value.id).then(res=>{
    if (res.code === 200) {
      emit('refreshTaskList');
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
 * @param classTaskFormValue    班级任务form
 */
function reset(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue, classTaskFormValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value= dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  classTaskForm.value = classTaskFormValue;
}
defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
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

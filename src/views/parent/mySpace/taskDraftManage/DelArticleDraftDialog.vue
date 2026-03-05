<!--删除任务草稿信息对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body width="50vw" @close="onCancel">
    <el-row>
      <span>确定要删除任务草稿 <span style="color: #f50006;font-weight: bold">{{articleDraftForm.taskName}}</span> 吗？</span>
    </el-row>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button @click="onDeleteArticleDraft" type="primary">{{dialogBtnTxt}}</el-button>
      </div>
    </template>
  </el-dialog>

</template>

<script setup>
import {ElMessage} from "element-plus";
import {deleteTaskDraft} from "@/api/task/taskDraftController.js";
import useTaskDraftStore from "@/store/modules/taskDraft.js";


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
const isEdit = ref(false);
const questionListForm = ref([]);
const taskDraftStore = useTaskDraftStore();
const emit = defineEmits();


/** 取消 */
function onCancel() {
  isOpenDialog.value = false;
}

/** 删除任务草稿 */
function onDeleteArticleDraft() {
  deleteTaskDraft(articleDraftForm.value.id).then(res=>{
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

<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body width="50vw" @close="onCancel">
    <el-form ref="typeRef"  label-width="80px">
      <el-row :justify="'center'" style="width: 100%">
        <el-col :span="6">
          <a-space direction="vertical" align="center">
            <a-qrcode :value="qrCodeText" />
            <span>[Scan WeChat]</span>
          </a-space>
        </el-col>
      </el-row>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancel">取 消</el-button>
        <el-button type="primary" @click="onCancel">{{ dialogBtnTxt }}</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>

const isOpenDialog = ref(false);
const dialogBtnTxt = ref(false);
const dialogTitle = ref('');
const qrCodeText = ref('');

function onCancel() {
  isOpenDialog.value = false;
}
/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param dialogBtnTxtValue     按钮标题
 * @param isOpenDialogValue     是否打开dialog
 */
function reset(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value= dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
}
defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__header {
  display: flex;
  justify-content: center;
  text-align: center;
  width: 100%;
}

.dialog-footer {
  display: flex;
  justify-content: center;
  align-items: center;

  .el-button {
    margin: 0 10px;
  }
}
</style>

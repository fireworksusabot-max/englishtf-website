<!--任务草稿发布对话框-->
<template>
  <el-dialog v-model="isOpenDialog" :title="dialogTitle" append-to-body :width="isMobile? '96vw':'50vw'" @close="cancel">
    <div class="task_option">
      <el-form-item label="选择学习小组" label-width="auto" prop="classId">
        <el-select v-model="taskInfoForm.classId" placeholder="请选择学习小组">
          <el-option v-for="(item, index) in clasInfoList" :label="item.className" :value="item.classId"/>
        </el-select>
      </el-form-item>
      <el-form-item label="任务时长" label-width="auto" prop="beginDate">
        <!--  <el-date-picker-->
        <!--      v-model="taskInfoForm.startTime"-->
        <!--      clearable="true"-->
        <!--      value-format="YYYY-MM-DD HH:mm"-->
        <!--      format="YYYY-MM-DD HH:mm"-->
        <!--      placeholder="选择任务开始时间"-->
        <!--      time-format="HH:mm"-->
        <!--      type="datetime"-->
        <!--      :minute-step="5"-->
        <!--  />-->
        <!--</el-form-item>-->
        <!--<el-form-item label="结束时间" label-width="auto" prop="endDate">-->
        <!--  <el-date-picker-->
        <!--      v-model="taskInfoForm.endTime"-->
        <!--      clearable="true"-->
        <!--      value-format="YYYY-MM-DD HH:mm"-->
        <!--      format="YYYY-MM-DD HH:mm"-->
        <!--      placeholder="选择任务结束时间"-->
        <!--      time-format="HH:mm"-->
        <!--      type="datetime"-->
        <!--      :minute-step="5"-->
        <!--  />-->

        <el-date-picker
            v-model="taskTimeForm.startTime"
            :default-time="defaultTime"
            :disabledDate="disabledDateFn"
            :disabledMinutes="disabledMinutes"
            :picker-options="pickerOptions"
            :timeSelectOptions="timeOptions"
            align="right"
            end-placeholder="结束时间"
            format="YYYY-MM-DD HH:mm"
            range-separator="——"
            start-placeholder="开始时间"
            type="datetimerange"
            unlink-panels
            value-format="YYYY-MM-DD HH:mm"
            @change="changeTime"
        />
      </el-form-item>
      <el-row><span style="color: red;font-weight: bold">[任务时长不能超过120天]</span></el-row>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handlePublish">{{ dialogBtnTxt }}</el-button>
        <el-button @click="cancel">取 消</el-button>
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
import {deleteTaskDraft} from "../../../../api/task/taskDraftController.js";
import {addTask} from "../../../../api/task/taskInfoController.js";

const emit = defineEmits();
const isOpenDialog = ref(false);  // 是否打开Dialog表单
const dialogTitle = ref("");      // dialog表单title
const dialogBtnTxt = ref("");     // dialog表单按钮文本
const taskTimeForm = reactive({
  startTime: []
});
const taskInfoForm = ref({
  taskDraftId: "",
  classId: "",
  startTime: "",
  endTime: ""
});
const clasInfoList = ref([]);
const defaultTime = (() => {
  const now = new Date();
  const minutes = now.getMinutes();
  // 向上取整到最近的5的倍数
  const roundedMinutes = Math.ceil(minutes / 5) * 5;

  // 创建新的日期对象
  const adjustedTime = new Date(now);

  if (roundedMinutes >= 60) {
    // 如果分钟数需要进位，则小时加1，分钟设为0
    adjustedTime.setHours(adjustedTime.getHours() + 1);
    adjustedTime.setMinutes(0);
  } else {
    // 否则设置调整后的分钟数
    adjustedTime.setMinutes(roundedMinutes);
  }

  // 将秒和毫秒设置为0
  adjustedTime.setSeconds(0);
  adjustedTime.setMilliseconds(0);

  return adjustedTime;
})();

// 设置分钟选项
const timeOptions = {
  minutes: Array.from({length: 12}, (_, i) => i * 5) // [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]
}

// 禁用非5的倍数的分钟
const disabledMinutes = () => {
  const minutes = []
  for (let i = 0; i < 60; i++) {
    if (i % 5 !== 0) {
      minutes.push(i)
    }
  }
  return minutes
}


const disabledDateFn = (time) => {
  // 获取选中的开始时间
  const startDate = taskTimeForm.startTime?.[0] ? new Date(taskTimeForm.startTime[0]) : null;

  // 如果是选择开始时间，只需要限制不能选择过去的时间
  if (!startDate) {
    return time.getTime() < new Date() - 24 * 60 * 60 * 1000;
  }

  // 如果是选择结束时间，需要同时满足：
  // 1. 不能选择过去的时间
  // 2. 不能超过开始时间120天
  const maxDate = new Date(startDate.getTime() + 120 * 24 * 60 * 60 * 1000);
  return time.getTime() < new Date() - 24 * 60 * 60 * 1000 || time.getTime() > maxDate.getTime();
};

function changeTime(val) {
  if (!val) return;

  const startTime = new Date(val[0]);
  const endTime = new Date(val[1]);
  const now = new Date();

  // 将时间都转换为分钟进行比较
  const startMinutes = startTime.getTime() / (1000 * 60);
  const currentMinutes = now.getTime() / (1000 * 60);

  if (startMinutes + 1 < currentMinutes) {
    ElMessage.error("选择开始时间不能小于当前时间");
    return;
  }

  // 计算时间差（毫秒）
  const diffTime = endTime.getTime() - startTime.getTime();
  // 转换为天数
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  if (diffDays > 120) {
    ElMessage.warning("开始时间和结束时间的间隔不能超过120天");
    taskTimeForm.startTime = null; // 清空选择
    return;
  }
}

const pickerOptions = {
  disabledDate(time) {
    // 这里可以添加日期级别的禁用逻辑
    return false;
  },
  onPick: ({maxDate, minDate}) => {
    console.log(minDate, maxDate);
  },
  selectableRange: createTimeRanges()
};

function createTimeRanges() {
  const ranges = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 5) {
      const hour = h < 10 ? `0${h}` : h;
      const minute = m < 10 ? `0${m}` : m;
      ranges.push(`${hour}:${minute}:00 - ${hour}:${minute}:59`);
    }
  }
  return ranges.join(',');
}

function cancel() {
  taskTimeForm.startTime = null
  taskInfoForm.value = {
    taskDraftId: "",
    classId: "",
    startTime: "",
    endTime: ""
  };
  isOpenDialog.value = false;
}

/** 发布任务 */
function handlePublish() {
  const startDateTime = taskTimeForm.startTime?.[0] ? taskTimeForm.startTime[0] : null;  // 开始时间
  const endDateTime = taskTimeForm.startTime?.[1] ? taskTimeForm.startTime[1] : null;    // 结束时间
  if (!taskInfoForm.value.classId || !startDateTime || !endDateTime) {
    ElMessage.warning("将表单填写完整");
  } else if (endDateTime - startDateTime > 120 * 24 * 60 * 60 * 1000) {
    ElMessage.warning("开始时间和结束时间的间隔不能超过120天");
  } else if (endDateTime - startDateTime < 0) {
    ElMessage.warning("结束时间不能小于开始时间");
  } else {
    taskInfoForm.value.startTime = startDateTime;
    taskInfoForm.value.endTime = endDateTime;
    addTask(taskInfoForm.value).then(res => {
      if (res.code === 200) {
        ElMessage.success('发布成功，可以到[班级任务]查看~')
        isOpenDialog.value = false;
        cancel()
      } else {
        ElMessage.error(res.msg)
      }
    })
  }
}

/**
 * 表单重置
 * @param dialogTitleValue      dialog标题
 * @param dialogBtnTxtValue      dialog按钮
 * @param isOpenDialogValue     是否打开dialog
 * @param rowValue              form
 * @param clasInfoListValue     班级信息
 */
function reset(dialogTitleValue, dialogBtnTxtValue, isOpenDialogValue, rowValue, clasInfoListValue) {
  dialogTitle.value = dialogTitleValue;
  dialogBtnTxt.value = dialogBtnTxtValue;
  isOpenDialog.value = isOpenDialogValue;
  taskInfoForm.value.taskDraftId = rowValue.id;
  clasInfoList.value = clasInfoListValue;
}

defineExpose({
  reset
})
</script>

<style scoped>
.task_option {
  border: 1px solid #d9d9d9;
  padding: 15px 5px 0 5px;
}
</style>

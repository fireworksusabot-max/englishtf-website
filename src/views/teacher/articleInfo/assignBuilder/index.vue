<!--教师-AssignBuilder-->
<template>
  <div class="assign_builder">

    <!--非移动端_Assign Builder-START-->
    <el-card class="floating-card" v-if="!isMobile && isOpenDialog" shadow="hover">
      <el-row class="card_title_row" @click="onClickTitle">
        <el-col v-if="!isMobile" :span="4" class="assign_builder_icon">
          <img src="@/assets/images/teacher/Assign.png" height="20"/>
        </el-col>
        <el-col :span="20" class="assign_builder_title">
          <div>Assignment</div>
          <div>builder</div>
        </el-col>
      </el-row>
    </el-card>
    <!--非移动端_Assign Builder-END-->

    <!--Builder-Card-START-->
    <AssignTaskCard class="builder-task-card" ref="assignTaskCard" @onShowBuilderCard="onShowAssignBuilder"/>
    <!--Builder-Card-END-->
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

import AssignTaskCard from './AssignTaskCard.vue';
import {getAssignmentAiQuestions} from "../../../../api/aiQuestion/AIQuestionController.js";
import { useRoute } from 'vue-router';
import { ref } from 'vue';

const route = useRoute();
const isOpenDialog = ref(true);
const assignTaskCard = ref();

/** 子组件调用父组件显示Card */
function onShowAssignBuilder() {
  isOpenDialog.value = true;
}

function onClickTitle() {
  assignTaskCard.value.openDialog(true);
  isOpenDialog.value = false;
}

/**
 * 点击AssignmentBuilderTitle标题事件
 */
function onHandleClickAssignmentBuilderTitle() {
  onClickTitle()
}
defineExpose({
  onHandleClickAssignmentBuilderTitle
})

</script>

<style lang="scss" scoped>
.assign_builder {
  position: fixed;
  top: 150px;
  right: 0px;
  /*width: 280px;*/
  /*height: 85px;*/
  z-index: 1000;
}

.floating-card {
  /*width: 100%;*/
  /*height: 100%;*/
  /*width: 280px;*/
  //width: 280px;
  //height: 85px;
  //display: flex;
  //flex-direction: column;
  @media (max-width: 992px) {
    width: 200px;
  }

  @media (max-width: 768px) {

    width: 100px;
  }
}

.builder-task-card {
  /*width: 396px;*/
  width: 25vw;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media (max-width: 992px) {
    width: 40vw;
  }

  @media (max-width: 768px) {
    width: 80vw;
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
  @media (max-width: 992px) {
    font-size: 20px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
}
</style>

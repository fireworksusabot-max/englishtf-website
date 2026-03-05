<!--班级通知-->
<template>
  <div class="class_info">
    <!--<div v-if="isOpenDialog">-->
      <!--classMsg-START-->
      <el-row   v-if="isOpenDialog" v-for="(item, index) in classMsgList" :key="index">

        <!--左侧头像-START-->
        <el-col :span="4">
          <el-avatar :size="52" :src="AVATAR_URL"/>
        </el-col>
        <!--左侧头像-END-->

        <!--中间内容-START-->
        <el-col :span="15">
          <el-row><h4 style="font-weight: bold">{{ item.friendName }}</h4></el-row>
          <el-row>
          <span style="font-size: 14px;">
            <!--申请加入班级【<span style="color: #f33d41"> {{ item.className }} </span>】。-->
            申请加入学习小组【<span style="color: #f33d41"> {{ item.className }} </span>】。
          </span>
          </el-row>
        </el-col>
        <!--中间内容-END-->


        <el-col :span="5">
          <el-row style="display: flex; align-items: center; justify-content: flex-end;">
            <span style="font-size: 14px;float: right;margin-top: 5px">{{ item.date }}</span>
          </el-row>

          <el-row style="float: right;display: flex; align-items: center; justify-content: flex-end;">
            <el-button v-if="item.isPass" disabled style="height: 22px">接受</el-button>
            <el-button v-else style="height: 22px" type="primary">通过</el-button>
            <el-icon style="width: 15px; margin-left: 3px; cursor: pointer">
              <Delete/>
            </el-icon>
          </el-row>
        </el-col>
        <el-divider/>
      </el-row>
      <!--classMsg-END-->

      <!--分页-START-->
      <el-pagination
          v-show="queryParams.total > 0"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10]"
          :total="queryParams.total"
          layout="total, sizes, prev, pager, next, jumper"
          small="true"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
      <!--分页-END-->
    </div>
  <!--</div>-->
</template>

<script setup>

import {getClassRequestList} from "../../../api/teacher/inviteClass/classRequestController.js";

const AVATAR_URL = ref("http://pic.imeitou.com/uploads/allimg/220601/5-220601100026.jpg");
const isOpenDialog = ref(false);
const classMsgList = ref([
  // {id: 0, friendName: "Amy", className: "八年级 1 班", date: "2024-10-16", isPass: false},
  // {id: 1, friendName: "Amy", className: "八年级 2 班", date: "2024-10-16", isPass: true},
  // {id: 2, friendName: "Amy", className: "八年级 3 班", date: "2024-10-16", isPass: true},
  // {id: 3, friendName: "Amy", className: "八年级 4 班", date: "2024-10-16", isPass: false},
]);
const queryParams = ref({
  total: 10,
  pageNum: 1,
  pageSize: 10
});

function getClassMsgList() {
  getClassRequestList().then(res => {
    console.log(res)
  })
}

function showForm() {
  getClassMsgList();
  isOpenDialog.value = true;
  classMsgList.value = [
    {id: 0, friendName: "Amy", className: "八年级 1 班", date: "2024-10-16", isPass: false},
    {id: 1, friendName: "Amy", className: "八年级 2 班", date: "2024-10-16", isPass: true},
    {id: 2, friendName: "Amy", className: "八年级 3 班", date: "2024-10-16", isPass: true},
    {id: 3, friendName: "Amy", className: "八年级 4 班", date: "2024-10-16", isPass: false},
  ];
}
// onMounted(()=>{
//   getClassMsgList()
// })
defineExpose({
  showForm
})
</script>

<style lang="scss" scoped>
.class_info {
  width: 100%;
  height: 100%;
}
</style>

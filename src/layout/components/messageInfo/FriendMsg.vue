<!--好友通知-->
<template>
  <div class="friend_info">

    <!--friendMsg-START-->
    <el-row v-for="(item, index) in friendMsgList" class="friend_msg_row">
      <el-col :span="4">
        <el-avatar :size="52" :src="AVATAR_URL"/>
      </el-col>
      <el-col :span="15">
        <el-row><h4 style="font-weight: bold">{{ item.friendName }}</h4></el-row>
        <el-row><span style="font-size: 14px;">{{ item.date }} 申请成为好友</span></el-row>
      </el-col>
      <el-col :span="5">
        <el-button v-if="item.isPass" style="height: 22px" disabled>接受</el-button>
        <el-button v-else style="height: 22px" type="primary">通过</el-button>
        <el-icon style="width: 15px; margin-left: 10px; cursor: pointer"><Delete /></el-icon>
      </el-col>
      <el-divider style="margin-top: 5px"/>
    </el-row>
    <!--friendMsg-END-->

    <!--分页-START-->
    <el-pagination
        v-show="queryParams.total > 0"
        :total="queryParams.total"
        :page-sizes="[10]"
        small="true"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
    <!--分页-END-->

  </div>
</template>

<script setup>

const AVATAR_URL = ref("http://pic.imeitou.com/uploads/allimg/220601/5-220601100026.jpg");

const friendMsgList = ref([
  {id: 0, friendName: "Amy", date: "2024-10-16", isPass: false},
  {id: 1, friendName: "Amy", date: "2024-10-16", isPass: true},
  {id: 2, friendName: "Amy", date: "2024-10-16", isPass: true},
  {id: 3, friendName: "Amy", date: "2024-10-16", isPass: false},
  {id: 4, friendName: "Amy", date: "2024-10-16", isPass: false},
  {id: 5, friendName: "Amy", date: "2024-10-16", isPass: true},
  {id: 6, friendName: "Amy", date: "2024-10-16", isPass: true},
  {id: 7, friendName: "Amy", date: "2024-10-16", isPass: false},
  {id: 8, friendName: "Amy", date: "2024-10-16", isPass: false},
  {id: 9, friendName: "Amy", date: "2024-10-16", isPass: false},
]);
const queryParams = ref({
  total: 10,
  pageNum: 1,
  pageSize: 10
});
</script>

<style lang="scss" scoped>
.friend_info {
  width: 100%;
  height: 100%;
}
</style>

<!--系统通知-->
<template>
  <div class="sys_info">

    <!--sysMsg-START-->
    <el-card style="margin-bottom: 15px;border: 1px solid #b6b6b6 !important;" v-for="(item, index) in friendMsgList">

      <!--系统通知Title-START-->
      <el-row>
        <el-col :span="18">
          <el-row><h4 style="font-weight: bold">系统通知</h4></el-row>
        </el-col>
        <el-col :span="6">
          <el-row style="display: flex; align-items: center; justify-content: flex-end;">
            <span style="font-size: 14px;float: right;margin-top: 5px">{{ item.date }}</span>
            <el-icon style="width: 15px; margin-left: 3px; cursor: pointer">
              <Delete/>
            </el-icon>
          </el-row>
        </el-col>
      </el-row>
      <el-row>
        <el-divider style="padding: 5px 0 5px 0; margin: 0;" />
      </el-row>
      <!--系统通知Title-END-->

      <!--系统通知内容-START-->
      <el-row class="notification-content">
        <span style="font-size: 14px;">{{ item.content }}</span>
      </el-row>
      <!--系统通知内容-END-->

    </el-card>
    <!--sysMsg-END-->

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
</template>

<script setup>

const AVATAR_URL = ref("http://pic.imeitou.com/uploads/allimg/220601/5-220601100026.jpg");

const friendMsgList = ref([
  {
    id: 0,
    content: "维护通知：系统于2024年9月7日凌晨维护。系统于2024年9月7日凌晨维护。系统于2024年9月7日凌晨维护。系统于2024年9月7日凌晨维护。系统于2024年9月7日凌晨维护。系统于2024年9月7日凌晨维护。",
    date: "2024-10-16",
    isPass: false
  },
  {id: 1, content: "温馨提醒：系统新版本发布。", date: "2024-10-16", isPass: false},
  {id: 2, content: "温馨提醒：系统新版本发布。", date: "2024-10-16", isPass: true},
]);
const queryParams = ref({
  total: 10,
  pageNum: 1,
  pageSize: 10
});

</script>

<style lang="scss" scoped>
:deep(.el-card__body) {
  padding-left: 5px !important;
  padding-right: 8px !important;
}

.sys_info {
  width: 100%;
  height: 100%;
}
.notification-content {
  background-color: #f9f9f9; // 柔和的背景色
  padding: 5px; // 增加内边距
  font-size: 15px;
  font-weight: 500; // 中等粗细，让文本显得更正式
  color: #333; // 深灰色的文本颜色
  line-height: 1.5; // 提高行间距，使文本更易阅读
}

</style>

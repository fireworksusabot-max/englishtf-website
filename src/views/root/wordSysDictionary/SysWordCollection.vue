<!--[系统词库]生词收藏-table-->
<template>
  <div style="height: 100%; width: 100%; padding: 8px;">
    <!--搜索-START-->
    <el-row>
      <el-col :span="6">

      </el-col>
    </el-row>
    <!--搜索-END-->

    <!--新增-START-->
    <el-row class="m_bottom_5">
      <el-col :span="6">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAdd"
            disabled
        >新增</el-button>
      </el-col>
    </el-row>
    <!--新增-END-->

    <!-- 单词列表-START -->
    <el-row class="table_container">
      <el-table :data="wordList" border class="el_table_fontsize_16"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <el-table-column align="center" label="编号" prop="wordId" width="180"/>
        <el-table-column align="center" label="单词" prop="word" width="180">
          <template #default="scope">
            <span>{{scope.row.word}}</span>
            <!-- 复制图标 -->
            <el-tooltip effect="dark" content="点击复制" placement="top">
              <el-button @click="copyToClipboard(scope.row.word)" type="text" class="copy-icon-button">
                <el-icon><DocumentCopy /></el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column align="center" label="词性" prop="wordType" width="90"/>
        <!--<el-table-column align="center" label="注释(英文)" prop="englishAnnotation" />-->
        <el-table-column align="center" label="注释(中文)" prop="chineseAnnotation" width="180"/>
        <!--<el-table-column align="center" label="程度" prop="knowLabel" width="80">-->
        <!--  <template #default="scope">-->
        <!--    <el-tag v-if="scope.row.familiarityLevel===0" type="danger">陌生</el-tag>-->
        <!--    <el-tag v-else-if="scope.row.familiarityLevel===1" type="success">掌握</el-tag>-->
        <!--    <el-tag v-else-if="scope.row.familiarityLevel===2" type="info">熟悉</el-tag>-->
        <!--  </template>-->
        <!--</el-table-column>-->
        <el-table-column align="center" fixed="right" label="操作">
          <template #default="scope">
            <el-button link type="primary" @click="handleWordValue(scope.row)">预览</el-button>
            <el-button link type="primary" @click="handleEditWord(scope.row)">编辑</el-button>

            <!-- 显示当前行的编辑 popover -->
            <el-popover
                v-if="isOpenEditPopover"
                v-model:visible="popoverVisible[scope.row.word]"
                trigger="focus"
                :width="250"
                placement="top">
              <el-row align="middle" justify="space-between">
                <!-- 第一个 row 对齐 -->
                <el-col :span="24">
                  <span>修改单词<span style="color: red; margin: 0 5px 0 5px">{{ scope.row.word }}</span>熟悉程度为</span>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="24">
                  <el-radio-group v-model="wordLevelUpdateReq.familiarityLevel">
                    <el-radio :label="0" value="0">陌生</el-radio>
                    <el-radio :label="1" value="1">掌握</el-radio>
                    <el-radio :label="2" value="2">熟悉</el-radio>
                  </el-radio-group>
                </el-col>
              </el-row>

              <el-row justify="space-between">
                <!-- 第二个 row 对齐，按钮左对齐，右对齐 -->
                <el-col :span="12">
                  <el-button size="small" type="primary" @click="saveEditWordLevel(scope.row)">保存</el-button>
                </el-col>
                <el-col :span="12" style="text-align: right">
                  <el-button size="small" @click="onCancelEditWordLevel()">取消</el-button>
                </el-col>
              </el-row>

              <template #reference>
                <el-button link type="primary" @click="() => handleUpdateWord(scope.row)">修改程度</el-button>
              </template>
            </el-popover>

            <el-button v-if="!isOpenEditPopover" link type="primary" @click="handleUpdateWordEven(scope.row)">修改程度</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- 单词 列表-END -->
    <!-- 分页-START -->
    <el-pagination
        v-show="total > 0"
        :page-sizes="[10]"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :total="total"
        layout="total,sizes,prev, pager, next, jumper"
        @current-change="handleCurrentChange"
    />
    <!-- 分页-END -->

    <!-- 单词详情弹窗-START -->
    <SysWordCard ref="wordCardDialog"/>
    <!-- 单词详情弹窗-END -->

    <!-- 系统单词弹窗-START -->
    <SysWordEditCard ref="wordCardDialog"/>
    <!-- 系统单词详情弹窗-END -->

    <!-- 单词编辑弹窗-START -->
    <el-dialog v-model="isOpenEditDialog" :title="dialogTitle" append-to-body width="85vw">
      <!--班级学生小组列表-START-->
      <el-row>

      </el-row>
    </el-dialog>
    <!-- 单词编辑弹窗-END -->

  </div>
</template>
<script setup>
import {ref, watch} from "vue";
import { useRouter } from 'vue-router'
import {ElMessage} from "element-plus";
import {getWordListByLibraryId, updateWordLevel} from "../../../api/collect/collectWord/wordController.js";
import SysWordCard from './SysWordCard.vue'
import SysWordEditCard from './SysWordEditCard.vue'

const wordList = ref([])
const router = useRouter()
// 接收父组件传递过来的值
const collectLibraryId = defineProps(['collectLibraryIdValue']);
var collectLibraryIdValue = JSON.parse(JSON.stringify(collectLibraryId)).collectLibraryIdValue;
const collectArticleList = ref([]);
const wordCardDialog = ref();
// 管理每一行的 popover 显示状态
const popoverVisible = ref({});
const popoverVisibleRowWord = ref();
const isOpenEditPopover = ref(false)
const wordLevelUpdateReq = ref({
  wordId: "",
  libraryId: collectLibraryIdValue,
  word: "",
  familiarityLevel: 0
})
const total = ref();
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  libraryId: collectLibraryIdValue
});
const isOpenEditDialog = ref(false)
const isOpenDeleteDialog = ref(false)
const dialogTitle = ref("")
const deleteWordValue = ref("")

watch(collectLibraryId,(newValue,oldValue)=>{
  queryParams.value.libraryId = newValue.collectLibraryIdValue
  getArticleListByGroupID(queryParams.value)
})

/** 复制功能 */
function copyToClipboard(value) {
  // 使用 Clipboard API
  navigator.clipboard.writeText(value)
      .then(() => {
        // 提示用户复制成功
        ElMessage.success('单词已复制~');
      })
      .catch(err => {
        ElMessage.error('复制失败，请重试！');
        console.error('复制失败:', err);
      });
};

/** 查看详情 */
function handleWordValue(row) {
  // console.log(row.englishAnnotation)
  wordCardDialog.value.onDialogValue('单词卡片', "确认", true, row.englishAnnotation)
}

// 初始化熟悉程度
function initLevel() {
  popoverVisible.value = {}
}
/** 编辑事件 */
function handleUpdateWordEven(row) {
  isOpenEditPopover.value = true;
  handleUpdateWord(row)
}
/** 修改熟悉程度事件 */
function handleUpdateWord(row) {
  // 先关闭所有行的 popover
  initLevel()
  wordLevelUpdateReq.value.familiarityLevel = row.familiarityLevel || 0; // 确保初始化熟悉度
  // 显示当前行的 popover
  popoverVisible.value[row.word] = true;
}


/** 保存修改单词程度 */
function saveEditWordLevel(row) {
  wordLevelUpdateReq.value.wordId = row.wordId;
  wordLevelUpdateReq.value.word = row.word;
  updateWordLevel(wordLevelUpdateReq.value).then(res=>{
    if (res.code === 200) {
      getArticleListByGroupID(queryParams.value);
      onCancelEditWordLevel()
      ElMessage.success(res.msg)
    }
  })
}

/** 取消tag熟悉程度事件 */
function onCancelEditWordLevel() {
  initLevel();
  isOpenEditPopover.value = false;
}

/** 编辑系统单词事件 */
function handleEditWord(row) {
  wordCardDialog.value.onDialogValue('单词卡片', "确认", true, row.englishAnnotation)
}

/** 通过收藏夹组ID,获取收藏文章列表 */
function getArticleListByGroupID(queryParam) {
  getWordListByLibraryId(queryParam).then(res=>{
    if (res.code === 200) {
      wordList.value = res.rows
      total.value = res.total
    }
  })
}

/** 跳转页面 */
function onClickArticle(item){
  articleInfoStore.setArticleInfo(item)
  router.push('/articleInfo')
}

/** 当前页码 */
const handleCurrentChange = (val) => {
  queryParams.value.pageNum = val
  getArticleListByGroupID(queryParams.value)
}



onMounted(()=>{
  getArticleListByGroupID(queryParams.value)
})

</script>
<style lang="scss" scoped>
// 表格
.table_container {
  display: flex;
  flex-direction: column;
  //height: 25vh;
  height: 100%;
  max-height: 80vh;
  overflow: auto;
  //height: calc(100vh - 150px);

  /* 设置表格 */
  :deep(.el-table) {
    flex: 1; /* 使表格占满可用空间 */
    //overflow-y: auto; /* 允许纵向滚动 */
    margin-bottom: 10px;

  }

  /* 设置表头字体大小 */
  :deep(.el-table .el-table__header th) {
    font-size: 15px;
  }

  /* 设置每行值的内边距 */
  :deep(.el-table .el-table__body td) {
    //padding: 15px;
  }
}

// 删除单词弹窗
.dialogDeleteWord {
  font-weight: bold;
  .word_text {
    color: red;
    margin: 0 5px 0 5px;
  }
}
.m_bottom_5 {
  margin-bottom: 5px;
}

</style>

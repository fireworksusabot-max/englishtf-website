<!--[班级词库]生词收藏-table-->
<template>
  <div style="height: 100%; width: 100%">
    <!-- 班级列表-START -->
    <el-row class="table_container">
      <el-table :data="wordList" border class="el_table_fontsize_16"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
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
        <el-table-column align="center" label="注释(英文)" prop="englishAnnotation"/>
        <el-table-column align="center" label="注释(中文)" prop="chineseAnnotation" width="180"/>
        <el-table-column align="center" label="程度" prop="knowLabel" width="80">
          <template #default="scope">
            <el-tag v-if="scope.row.familiarityLevel===0" type="danger">陌生</el-tag>
            <el-tag v-else-if="scope.row.familiarityLevel===1" type="success">熟悉</el-tag>
            <el-tag v-else-if="scope.row.familiarityLevel===2" type="info">掌握</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="right" label="操作" width="132">
          <template #default="scope">
            <el-button link type="primary" @click="handleUpdateWord(scope.row)">详情</el-button>
            <el-button link type="danger" @click="handleDeleteWord(scope.row)">删除单词</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- 班级列表-END -->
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
    <el-dialog v-model="isOpenEditDialog" :title="dialogTitle" append-to-body width="85vw">
      <!--班级学生小组列表-START-->
      <el-row>

      </el-row>
    </el-dialog>
    <!-- 单词详情弹窗-END -->

    <!-- 单词删除弹窗-START -->
    <el-dialog v-model="isOpenDeleteDialog" :title="dialogTitle" append-to-body width="50vw" custom-class="custom-dialog">
      <el-form>
        <el-row>
          <el-col :span="24">
            <div class="dialogDeleteWord">
              <span>你确定要删除</span>
              <span class="word_text">{{deleteWordValue}}</span>
              <span>该单词吗</span>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleEditStuInfo">确 认</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 单词删除弹窗-END -->
  </div>
</template>
<script setup>
import {ref, watch} from "vue";
import { useRouter } from 'vue-router'
import {ElMessage} from "element-plus";
import {getWordListByLibraryId} from "../../../api/collect/collectWord/wordController.js";

const wordList = ref([])
// const wordList = ref([
//   {id: "1", word: "abundant", wordType:"adj.", chineseAnnotation: "", englishAnnotation:"present in large quantities",knowLabel:0,remark: ""},
//   {id: "2", word: "accumulate", wordType:"v.", chineseAnnotation: "", englishAnnotation:"to gradually collect" ,knowLabel:1,remark: ""},
//   {id: "3", word: "accurate", wordType:"adj.", chineseAnnotation: "", englishAnnotation:"correct;free from errors" ,knowLabel:2,remark: ""},
// ])
const router = useRouter()
// 接收父组件传递过来的值
const collectLibraryId = defineProps(['collectLibraryIdValue']);
const collectArticleList = ref([]);
const total = ref();
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  libraryId: JSON.parse(JSON.stringify(collectLibraryId)).collectLibraryIdValue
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

/** 修改熟悉程度 */
function handleUpdateWord(row) {
  isOpenEditDialog.value = true;
  dialogTitle.value = "单词详情";
}

/** 删除单词 */
function handleDeleteWord(row) {
  isOpenDeleteDialog.value = true;
  deleteWordValue.value = row.word
  dialogTitle.value = "删除单词"
}
/** 通过收藏夹组ID,获取收藏文章列表 */
function getArticleListByGroupID(queryParam) {
  console.log(queryParam)
  console.log(collectLibraryId)
  getWordListByLibraryId(queryParam).then(res=>{
    if (res.code === 200) {
      wordList.value = res.rows
      total.value = res.total
    }
  })
}

/** 跳转页面 */
function onClickArticle(item){
  console.log('onClickArticle',item)
  articleInfoStore.setArticleInfo(item)
  router.push('/articleInfo')
}

/** 当前页码 */
const handleCurrentChange = (val) => {
  queryParams.value.pageNum = val
  getArticleListByGroupID(queryParams.value)
}




const collectWordDictionaryList = ref([
  {
    "tagName": '',
    "word": 'personal',
    "wordType": ['adj.', 'n'],
  }
]);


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
  max-height: 60vh;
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
</style>

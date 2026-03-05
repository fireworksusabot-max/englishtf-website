<!--[个人词库]生词收藏-table-->
<template>
  <div style="height: 100%; width: 100%">
    <!-- PC端_单词列表-START -->
    <el-row v-if="isDesktop" class="table_container">
      <el-table :data="wordList" border class="el_table_fontsize_16"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <el-table-column align="center" label="单词" prop="word" width="220">
          <template #default="scope">
            <span>{{ scope.row.word }}</span>
            <!-- 复制图标 -->
            <el-tooltip content="点击复制" effect="dark" placement="top">
              <el-button class="copy-icon-button" type="text" @click="copyToClipboard(scope.row.word)">
                <el-icon>
                  <DocumentCopy/>
                </el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column align="center" label="词性" prop="wordType" width="200"/>
        <!--<el-table-column align="center" label="注释(英文)" prop="englishAnnotation">-->
        <!--  <template #default="scope">-->
        <!--    <span>{{ typeof scope.row.englishAnnotation }}</span>-->
        <!--  </template>-->
        <!--</el-table-column>-->
        <el-table-column align="center" label="注释(中文)" prop="chineseAnnotation" width="200"/>
        <el-table-column align="center" label="程度" prop="knowLabel" width="120">
          <template #default="scope">
            <el-tag v-if="scope.row.familiarityLevel===0" type="danger">陌生</el-tag>
            <el-tag v-else-if="scope.row.familiarityLevel===1" type="success">掌握</el-tag>
            <el-tag v-else-if="scope.row.familiarityLevel===2" type="info">熟悉</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="right" label="操作">
          <template #default="scope">
            <el-button link type="primary" @click="handleWordValue(scope.row)">详情</el-button>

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
            <el-button link type="danger" @click="handleDeleteWord(scope.row)">删除单词</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- PC端_单词列表-END -->

    <!-- iPad端_单词列表-START -->
    <el-row v-if="isTablet" class="table_container">
      <el-table :data="wordList" border class="el_table_fontsize_16"
                @selection-change="handleSelectionChange">
        <el-table-column align="center" type="selection" width="65"/>
        <el-table-column align="center" label="单词" prop="word" width="220">
          <template #default="scope">
            <span>{{ scope.row.word }}</span>
            <!-- 复制图标 -->
            <el-tooltip content="点击复制" effect="dark" placement="top">
              <el-button class="copy-icon-button" type="text" @click="copyToClipboard(scope.row.word)">
                <el-icon>
                  <DocumentCopy/>
                </el-icon>
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column align="center" label="词性" prop="wordType" width="200"/>
        <!--<el-table-column align="center" label="注释(英文)" prop="englishAnnotation">-->
        <!--  <template #default="scope">-->
        <!--    <span>{{ typeof scope.row.englishAnnotation }}</span>-->
        <!--  </template>-->
        <!--</el-table-column>-->
        <el-table-column align="center" label="注释(中文)" prop="chineseAnnotation" width="200"/>
        <el-table-column align="center" label="程度" prop="knowLabel" width="120">
          <template #default="scope">
            <el-tag v-if="scope.row.familiarityLevel===0" type="danger">陌生</el-tag>
            <el-tag v-else-if="scope.row.familiarityLevel===1" type="success">掌握</el-tag>
            <el-tag v-else-if="scope.row.familiarityLevel===2" type="info">熟悉</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" fixed="right" label="操作">
          <template #default="scope">
            <el-button link type="primary" @click="handleWordValue(scope.row)">详情</el-button>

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
            <el-button link type="danger" @click="handleDeleteWord(scope.row)">删除单词</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <!-- iPad端_单词列表-END -->

    <!-- 移动端_单词列表-START -->
    <el-row v-if="isMobile" style="width: 100vw;height: 54vh; overflow: hidden">
      <el-col :span="24" style="height: 100%; overflow-y: auto">
        <!--单词表格_START-->
        <el-row v-if="wordList.length > 0">
          <el-col :span="24">
            <el-card v-for="(item, index) in wordList" :key="index"
               style="margin: 10px 2vw 10px 2vw; padding: 0 !important;" >
              <!--<el-col :span="1"></el-col>-->
              <el-col :span="23">
                <el-row @click="handleWordValue(item)">
                  <span style="font-size: 16px; font-weight: bold">{{item.word}}</span>
                  <span style="margin-left: 2vw"><el-tag>{{item.wordType}}</el-tag></span>
                  <span style="margin-left: 2vw">
                    <el-tag v-if="item.familiarityLevel===0" type="danger">陌生</el-tag>
                    <el-tag v-else-if="item.familiarityLevel===1" type="success">掌握</el-tag>
                    <el-tag v-else-if="item.familiarityLevel===2" type="info">熟悉</el-tag>
                  </span>
                </el-row>
                <!--<el-row v-if="item.englishAnnotation">-->
                <!--  <el-col :span="24"><span>{{item.englishAnnotation}}</span></el-col>-->
                <!--</el-row>-->
                <el-row v-if="item.chineseAnnotation">
                  <el-col :span="24"><span>{{item.chineseAnnotation}}</span></el-col>
                </el-row>
                <el-row>
                  <el-col :span="24">
                    <el-button link type="primary" @click="handleWordValue(item)" size="small">详情</el-button>
                    <!-- 显示当前行的编辑 popover -->
                    <el-popover
                        v-if="isOpenEditPopover"
                        v-model:visible="popoverVisible[item.word]"
                        trigger="focus"
                        :width="250"
                        placement="top">
                      <el-row align="middle" justify="space-between">
                        <!-- 第一个 row 对齐 -->
                        <el-col :span="24">
                          <span>修改单词<span style="color: red; margin: 0 5px 0 5px">{{ item.word }}</span>熟悉程度为</span>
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
                          <el-button size="small" type="primary" @click="saveEditWordLevel(item)">保存</el-button>
                        </el-col>
                        <el-col :span="12" style="text-align: right">
                          <el-button size="small" @click="onCancelEditWordLevel()">取消</el-button>
                        </el-col>
                      </el-row>

                      <template #reference>
                        <el-button link type="primary" @click="() => handleUpdateWord(item)">修改程度</el-button>
                      </template>
                    </el-popover>
                    <el-button v-if="!isOpenEditPopover" link type="primary" @click="handleUpdateWordEven(item)" size="small">修改程度</el-button>
                    <el-button link type="danger" @click="handleDeleteWord(item)">删除单词</el-button>
                  </el-col>
                </el-row>
              </el-col>
            </el-card>
            <el-divider  style="margin: 1vh 0 1vh 0"/>
          </el-col>
        </el-row>
        <!--单词表格_END-->

        <el-row v-else>
          <el-col :span="24">
            <el-empty description="No Data"></el-empty>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <!-- 移动端_单词列表-END -->

    <!-- PC端_分页-START -->
    <el-pagination
        v-if="isDesktop"
        v-show="total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-sizes="[10]"
        :total="total"
        layout="total,sizes,prev, pager, next, jumper"
        @current-change="handleCurrentChange"
    />
    <!-- PC端_分页-END -->

    <!-- 非PC端_分页-START -->
    <el-pagination
        v-if="!isDesktop"
        v-show="total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :page-sizes="[10]"
        :total="total"
        style="padding-bottom: 1vh;padding-left: 2vw"
        :pager-count="3"
        layout="sizes,prev, pager, next"
        @current-change="handleCurrentChange"
    />
    <!-- 非PC端_分页-END -->

    <!-- 单词详情弹窗-START -->
    <WordCard ref="wordCardDialog"/>
    <!-- 单词详情弹窗-END -->

    <!-- 单词编辑弹窗-START -->
    <el-dialog v-model="isOpenEditDialog" :title="dialogTitle" append-to-body width="85vw">
      <!--班级学生小组列表-START-->
      <el-row>

      </el-row>
    </el-dialog>
    <!-- 单词编辑弹窗-END -->

    <!-- 单词删除弹窗-START -->
    <el-dialog v-model="isOpenDeleteDialog" :title="dialogTitle" append-to-body custom-class="custom-dialog"
               width="50vw">
      <el-form>
        <el-row>
          <el-col :span="24">
            <div class="dialogDeleteWord">
              <span>你确定要删除</span>
              <span class="word_text">{{ wordDeleteReq.word }}</span>
              <span>该单词吗</span>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="onDeleteWord">确 认</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 单词删除弹窗-END -->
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


import {ref, watch} from "vue";
import {useRouter} from 'vue-router'
import {ElMessage} from "element-plus";
import {deleteWord, getWordListByLibraryId, updateWordLevel} from "../../../api/collect/collectWord/wordController.js";
import WordCard from './WordCard.vue'

const wordList = ref([])
const router = useRouter()
// 接收父组件传递过来的值
const collectLibraryId = defineProps(['collectLibraryIdValue']);
var collectLibraryIdValue = JSON.parse(JSON.stringify(collectLibraryId)).collectLibraryIdValue;
const collectArticleList = ref([]);
const total = ref();
const queryParams = ref({
  pageNum: '1',
  pageSize: '10',
  libraryId: collectLibraryIdValue
});
const isOpenEditDialog = ref(false)
const isOpenDeleteDialog = ref(false)
const dialogTitle = ref("")
const wordDeleteReq = ref({
  wordId: "",
  libraryId: collectLibraryIdValue,
  word: "",
})
const wordCardDialog = ref()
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
const refs = ref([])
const setDom = (el) => {
  refs.value.push(el)
}

watch(collectLibraryId, (newValue, oldValue) => {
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

/** 删除单词事件 */
function handleDeleteWord(row) {
  isOpenDeleteDialog.value = true;
  wordDeleteReq.value.word = row.word
  wordDeleteReq.value.wordId = row.wordId
  dialogTitle.value = "删除单词"
}

/** 删除单词 */
function onDeleteWord() {
  deleteWord(wordDeleteReq.value).then(res=>{
    if (res.code === 200){
      getArticleListByGroupID(queryParams.value);
      isOpenDeleteDialog.value = false;
      ElMessage.success(res.msg)
    } else {
      ElMessage.error(res.msg)
    }
  })
}

/** 通过收藏夹组ID,获取收藏文章列表 */
function getArticleListByGroupID(queryParam) {
  getWordListByLibraryId(queryParam).then(res => {
    if (res.code === 200) {
      wordList.value = res.rows
      total.value = res.total
    }
  })
}

/** 跳转页面 */
function onClickArticle(item) {
  articleInfoStore.setArticleInfo(item)
  router.push('/articleInfo')
}

/** 当前页码 */
const handleCurrentChange = (val) => {
  queryParams.value.pageNum = val
  getArticleListByGroupID(queryParams.value)
}


onMounted(() => {
  getArticleListByGroupID(queryParams.value);
  initLevel()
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

:deep(.el-card__body) {
  @media (max-width: 992px) {

  }

  @media (max-width: 768px) {
    padding: 10px 0 10px 1vw !important;
  }
}
</style>

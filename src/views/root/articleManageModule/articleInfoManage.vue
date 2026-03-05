<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true"  label-width="68px">
      <el-form-item label="类型名" prop="configName">
        <el-select v-model="queryParams.articleTypeId" placeholder="类型状态" clearable>
          <el-option
              v-for="dict in articleTyleList"
              :key="dict.articleTypeId"
              :label="dict.articleTypeName"
              :value="dict.articleTypeId"
          />
        </el-select>
        <!--<el-input-->
        <!--    v-model="queryParams.configName"-->
        <!--    placeholder="请输入类型名称"-->
        <!--    clearable-->
        <!--    style="width: 240px"-->
        <!--    @keyup.enter="handleQuery"-->
        <!--/>-->
      </el-form-item>
      <el-form-item label="类型状态" prop="configType">
        <el-select v-model="queryParams.auditStatus" placeholder="类型状态" clearable>
          <el-option
              v-for="dict in sys_yes_no"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间" style="width: 308px;">
        <el-date-picker
            v-model="dateRange"
            value-format="YYYY-MM-DD"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery" >搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery" disabled>重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <!--v-hasPermi="['system:config:add']"-->
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAdd"
            disabled
        >新增</el-button>
      </el-col>
    </el-row>

    <el-table :data="articleInfoList" border  style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="articleId" label="编号" align="center" width="180" fixed="left"/>
      <el-table-column prop="articleCover" label="封面" align="center" width="200" fixed="left">
        <template  #default="scope">
          <img style="width: 100%;" :src="scope.row.articleCover" />
        </template>
      </el-table-column>
      <el-table-column prop="articleTitle" label="文章标题" align="center" width="250" fixed="left"/>
      <el-table-column prop="auditStatus" label="状态" align="center"  width="95" fixed="left">
        <template  #default="scope">
          <el-tag v-if="scope.row.auditStatus=='1'" shape="round" theme="success">
            <CheckCircleFilledIcon />
            发布通过
          </el-tag>
          <el-tag v-if="scope.row.auditStatus=='0'" shape="round" theme="danger">
            <CloseCircleFilledIcon />
            停用
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="articleTypeId" label="类型" align="center" width="150" />
      <el-table-column prop="articleIntroduction" align="center"  label="文章介绍" width="420">
      </el-table-column>
      <el-table-column prop="articleSource" align="center" label="文章来源" width="120" />
      <el-table-column prop="clickCount" align="center" label="clickCount" width="95" />
      <el-table-column prop="collectCount" align="center" label="collectCount" width="105" />
      <el-table-column prop="likeCount" align="center" label="likeCount" width="95" />
      <el-table-column prop="publishTime" align="center" label="publishTime" width="120" />
      <el-table-column prop="sortWeight" align="center" label="sortWeight" width="120" />
      <el-table-column prop="tags" align="center" label="tags" width="120" />
      <el-table-column prop="remark" align="center" label="备注" width="480" />
      <el-table-column  prop="createTime" align="center" label="创建时间" width="180" />
      <el-table-column  prop="updateTime" align="center" label="更新时间" width="180" />
      <el-table-column fixed="right" align="center" label="操作" width="220">
        <template #default="scope">
          <el-button link type="primary" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button link type="warning" @click="handlePreview(scope.row)">预览</el-button>
          <el-button link type="danger" disabled @click="handleRowDel(scope.row.articleId)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!--dialog 编辑弹窗-->
    <el-dialog width="90vw" v-model="dialogFormVisible" :title="dialogType === 'add' ? '新增' : '编辑'" min-width="450px" @close="handleCloseDialog">
      <el-row :gutter="1">
        <el-col :span="12">
          <el-card>
            <el-form :model="dialogTableForm" label-width="auto">
              <el-form-item label="文章封面">
                <img :src="dialogTableForm.articleCover" style="width: 10vw"/>
              </el-form-item>
              <el-form-item label="文章来源URL">
                <a style="font-weight: bold; color: #409EFF" target="_blank" :href="dialogTableForm.articleUrl">{{dialogTableForm.articleUrl}}</a>
                <!--<el-input type="textarea" rows="auto" v-model="dialogTableForm.remark" autocomplete="off" />-->
              </el-form-item>
              <el-form-item label="文章标题">
                <el-input type="textarea" autosize v-model="dialogTableForm.articleTitle" autocomplete="off" />
              </el-form-item>
              <el-form-item label="状态">
                <el-select v-model="dialogTableForm.auditStatus" placeholder="状态">
                  <el-option
                      v-for="dict in sys_yes_no"
                      :key="dict.value"
                      :label="dict.label"
                      :value="dict.value"
                  />
                  <!--<el-option  key="1" label="发布通过" value="1"/>-->
                  <!--<el-option  key="0" label="停用" value="0"/>-->
                </el-select>
                <!--<el-tag v-if="dialogTableForm.auditStatus=='1'" shape="round" theme="success">-->
                <!--  <CheckCircleFilledIcon />-->
                <!--  发布通过-->
                <!--</el-tag>-->
                <!--<t-tag v-if="dialogTableForm.auditStatus=='0'" shape="round" theme="danger">-->
                <!--  <CloseCircleFilledIcon />-->
                <!--  停用-->
                <!--</t-tag>-->
              </el-form-item>
              <el-form-item label="类型">
                <el-tag shape="round" theme="success">
                  <CheckCircleFilledIcon />
                  {{dialogTableForm.articleTypeId}}
                </el-tag>
              </el-form-item>
              <el-form-item label="文章介绍">
                <el-input type="textarea" autosize v-model="dialogTableForm.articleIntroduction" autocomplete="off" />
              </el-form-item>
              <el-form-item label="文章来源">
                <el-input type="textarea" autosize v-model="dialogTableForm.articleSource" autocomplete="off" />
              </el-form-item>
              <el-form-item label="文章正文">
                <el-input type="textarea"  autosize v-model="dialogTableForm.articleContent" autocomplete="off" />
              </el-form-item>
              <el-form-item label="点击数">
                <el-input v-model="dialogTableForm.clickCount" autocomplete="off" disabled/>
              </el-form-item>
              <el-form-item label="收藏数">
                <el-input v-model="dialogTableForm.collectCount" autocomplete="off" disabled/>
              </el-form-item>
              <el-form-item label="喜欢数">
                <el-input v-model="dialogTableForm.likeCount" autocomplete="off" disabled/>
              </el-form-item>
              <el-form-item label="发布时间" >
                <el-col :span="11">
                  <el-date-picker
                      v-model="dialogTableForm.publishTime"
                      type="date"
                      placeholder="选择发布时间"
                      style="width: 100%"
                  />
                </el-col>
                <!--<el-input v-model="dialogTableForm.publishTime" autocomplete="off" />-->
              </el-form-item>
              <el-form-item label="排序">
                <el-input v-model="dialogTableForm.sortWeight" autocomplete="off" disabled/>
              </el-form-item>
              <el-form-item label="标签" >
                <el-tag v-if="!dialogTableForm.tags" shape="round" theme="success">
                  <CheckCircleFilledIcon />
                  无
                </el-tag>
                <el-tag v-else shape="round" theme="success">
                  <CheckCircleFilledIcon />
                  {{dialogTableForm.tags}}
                </el-tag>
              </el-form-item>
            </el-form>
          </el-card>
        </el-col>
        <el-col :span="12">
            <!--文章标题-->
            <el-row>
              <el-col :span="24" class="article_title_card">
                <!--<a-card >-->
                  <el-row justify="center">
                    <el-col :span="12" >
                      <div class="article_title_type">Action</div>
                      <span class="article_title_title">{{preView.articleTitle}}</span>
                    </el-col>
                  </el-row>
                  <!--下拉框-->
                  <el-row>
                    <el-col :span="24" class="text-center">
                      <el-dropdown split-button type="primary" @command="(command)=>{handleCommand(command)}">
                        MAX
                        <template #dropdown>
                          <el-dropdown-menu>
                            <el-dropdown-item command="Original">Original</el-dropdown-item>
                            <el-dropdown-item command="OverView">1300</el-dropdown-item>
                            <el-dropdown-item command="OverView">1100</el-dropdown-item>
                            <el-dropdown-item command="OverView">900</el-dropdown-item>
                            <el-dropdown-item command="OverView">600</el-dropdown-item>
                            <!--<el-dropdown-item command="300L">300L</el-dropdown-item>-->
                          </el-dropdown-menu>
                        </template>
                      </el-dropdown>
                    </el-col>
                  </el-row>
                <!--</a-card>-->
              </el-col>
            </el-row>
            <!--正文-->
          <el-row  style="margin-top: 5px" justify="center">
            <el-col :span="24">
              <div v-html="preView.articleContent"></div>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
      <template #footer>
          <span class="dialog-footer">
            <el-button type="primary" @click="dialogConfirm">保存</el-button>
          </span>
      </template>
    </el-dialog>

    <!--dialog 预览弹窗-->
    <el-dialog v-model="isDialogPreview" title="预览" width="60vw" @close="handleCloseDialog">
      <!--文章标题-->
      <el-row>
        <el-col :span="24" class="article_title_card">
          <!--<a-card >-->
          <el-row justify="center">
            <el-col :span="12" >
              <div class="article_title_type">Action</div>
              <span class="article_title_title">{{preView.articleTitle}}</span>
            </el-col>
          </el-row>
          <!--下拉框-->
          <el-row>
            <el-col :span="24" class="text-center">
              <el-dropdown split-button type="primary" @command="(command)=>{handleCommand(command)}">
                MAX
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="Original">Original</el-dropdown-item>
                    <el-dropdown-item command="OverView">1300</el-dropdown-item>
                    <el-dropdown-item command="OverView">1100</el-dropdown-item>
                    <el-dropdown-item command="OverView">900</el-dropdown-item>
                    <el-dropdown-item command="OverView">600</el-dropdown-item>
                    <!--<el-dropdown-item command="300L">300L</el-dropdown-item>-->
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </el-col>
          </el-row>
          <!--</a-card>-->
        </el-col>
      </el-row>
      <!--正文-->
      <el-row  style="margin-top: 5px" justify="center">
        <el-col :span="24">
          <div v-html="previewHtml"></div>
        </el-col>
      </el-row>
    </el-dialog>
    <el-pagination
        v-show="total > 0"
        :total="total"
        :page-sizes="[10,20,50]"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup>
import { listConfig, getConfig, delConfig, addConfig, updateConfig, refreshCache } from "@/api/system/config";
import { listArticleType } from '@/api/article/articleType.js';
import { ElMessage } from 'element-plus'
import {delArticleInfo, listArticleInfo, updateArticleInfo} from "../../../api/article/articleInfo.js";
import {watch} from 'vue';

// 文章列表
const articleInfoList = ref([]);
/** 查询请求 */
const queryParams = ref({
  pageNum: 1,
  pageSize: 20,
  articleTypeId: undefined,
  auditStatus: 1
});
const total = ref(0);
// 多选
const multipleSelection = ref([]);
// 弹窗数据
const dialogTableForm = ref({})
// 弹窗是否打开
const dialogFormVisible = ref(false);
/** 弹窗类型 */
const dialogType =ref('')
/** 类型状态下拉框 */
const sys_yes_no = ref([
  {
    value: 1,
    label: '发布通过',
  },
  {
    value: 0,
    label: '停用',
  }
]);
const isDialogPreview = ref(false);   // 预览弹窗
const preView =  ref({
  articleTitle: '',
  articleContent: ''
}); // 预览内容

const previewHtml = ref('');          // 预览内容
const editPreView = ref('');          // 编辑文章正文
const articleTyleList = ref([]);     // 文章类型列表
/** 获取文章信息列表 */
function initArticleInfo(query) {
  listArticleInfo(query).then(res=>{
    if (res.code === 200 ) {
      // console.log(res)
      // console.log(res.rows)
      // console.log(res.total)
      articleInfoList.value = res.rows;
      total.value = res.total;
    }
  })
}
/** 新增按钮 */
function handleAdd() {
  dialogTableForm.value = {}
  dialogType.value = "add"
  dialogFormVisible.value = true
}
/**  编辑按钮 */
const handleEdit = (val) => {
  dialogTableForm.value = val
  editPreView.value = val.articleContent;
  previewHtml.value = val.articleContent.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
  dialogType.value = "edit"
  dialogFormVisible.value = true
}
/** 监听 */
watch(dialogTableForm,(newValue,oldValue)=>{
  preView.value = newValue;
  // 检查是否已经应用了替换规则
  const hasAppliedRule = /style="max-width:100%;height:auto"/i.test(preView.value.articleContent);

  // 如果还没有应用规则，则应用规则
  if (!hasAppliedRule) {
    preView.value.articleContent = preView.value.articleContent.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
  }
},{ deep: true })
/** 取消 */
function handleCloseDialog() {
  initArticleInfo(queryParams.value);
  // dialogTableForm.value = {}
  // dialogFormVisible.value = false
}
/** 保持按钮 */
const dialogConfirm = () => {
  dialogTableForm.value.articleTypeId = null
  updateArticleInfo(dialogTableForm.value).then(res=>{
    if (res.code === 200) {
      ElMessage.success('更新成功');
      initArticleInfo(queryParams.value);
      dialogFormVisible.value = false
    }else {
      ElMessage.error('更新失败')
    }
  })
}
/** 删除一条按钮 */
const handleRowDel = (id) => {
  delArticleInfo(id).then(res=>{
    if (res.code === 200) {
      ElMessage.success('删除成功');
      initArticleInfo();
    }
  })
}

/** 删除多条 */
const handleListDel = () => {
  multipleSelection.value.forEach(id => {
    handleRowDel(id)
  })
  multipleSelection.value = [];
}
/** 显示页面 */
function handleSizeChange(val) {
  queryParams.value.pageSize = val
  initArticleInfo(queryParams.value);
}
/** 页面数跳转 */
function handleCurrentChange(val) {
  queryParams.value.pageNum = val
  initArticleInfo(queryParams.value);
}
/** 预览 */
function handlePreview(row) {
  preView.value = row;
  isDialogPreview.value = true;
  previewHtml.value = row.articleContent.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
}
/** 查询文章类型列表 */
function initArticleTypeList() {
  listArticleType(null).then(res =>{
    if (res.code === 200) {
      articleTyleList.value = res.rows
    }
  })
}
/** 搜索 */
function handleQuery() {
  // console.log('queryParams',queryParams.value)
  initArticleInfo(queryParams.value);
}
onMounted(()=>{
  initArticleTypeList()
  initArticleInfo(queryParams.value);
})
</script>

<style lang="scss" scoped>
//文章标题
.article_title_card {
  background-color: #FEEAF9;
  width: 100vw;
  padding: 0px;
  margin: 0px;
}

//文章标题——类别
.article_title_type {
  font-size: 12px;
  font-weight: bold;
  color: #005587
}

//文章标题——标题
.article_title_title {
  width: 75vw;
  text-align: center;
  font-size: 25px;
  font-weight: bold
}
</style>

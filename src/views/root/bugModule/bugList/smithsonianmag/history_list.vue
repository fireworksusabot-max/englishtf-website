<template>
  <div class="app-container">
    <el-row>
      <el-col :span="24">
        <el-form  :model="ruleForm" ref="queryForm" :inline="true"  label-width="68px">
          <el-form-item label="网址" prop="searchLabelList">
            <el-select v-model="url" placeholder="选择具体的网址" style="width: 35vw">
              <el-option v-for="(item,index) in searchLabelList" :label="item.bugArticleTypeName" :value="item.articleTypeUrl" />
            </el-select>
          </el-form-item >
          <el-form-item prop="url">
            <el-input
                style="width: 35vw"
                v-model="url"
                placeholder="请输入URL"
                clearable
                @keyup.enter.native="handleQuery"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
            <el-button icon="Refresh" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
  <div style="padding: 10px">
    <div>typeName:<span style="font-weight: bold">{{typeName}}</span></div>
    <div>typeUrl:<span style="font-weight: bold">{{typeUrl}}</span></div>
    <div>totalNum:<span style="font-weight: bold">{{total}}</span></div>
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane label="预览" name="预览">
        <el-card v-for="(item,index) in  newsList" style="margin: 10px">
          <el-row :gutter="25">
            <el-col :span="3">
              <img :src="item.imgResult" style="width: 100%"/>
            </el-col>
            <el-col :span="21">
              <h3>{{item.title}}</h3>
              <h4>{{item.introduce}}</h4>
              <h4 style="font-weight: bold;">{{item.dateTime}}</h4>
            </el-col>
          </el-row>
        </el-card>
      </el-tab-pane>
      <el-tab-pane label="源样式" name="源样式">
        <el-card v-for="(item,index) in  newsList" style="margin: 10px">
          <div>跳转链接:</div>
          <div>{{item.infoUrl}}</div>
          <div>标题:</div>
          <div>{{item.title}}</div>
          <div>副标题:</div>
          <div>{{item.introduce}}</div>
          <div>图片:</div>
          <div>{{item.imgResult}}</div>
          <div>时间:</div>
          <div>{{item.dateTime}}</div>
        </el-card>
      </el-tab-pane>
    </el-tabs>
    <el-row>
      <el-pagination
          v-model:current-page="pageNum"
          :page-size="pageSize"
          :total="total"
          :page-sizes="pageSizeArray"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
    </el-row>
  </div>
</template>

<script setup>
import {onMounted} from "vue";
import {listType} from "@/api/bug/bugType";
import {articleList} from "@/api/bug/bugList/smithsonianmagList";

const { proxy } = getCurrentInstance();
//查询的searchLabel
const  searchLabelList = ref([])
//tab高亮
const activeName =ref("预览")
const typeName =ref("")
const typeUrl =ref("")

// 遮罩层
const loading = ref(true)
// 表单参数
const form = ref({})
const url = ref('')
const newsList = ref([])
let pageNum = ref(1); //当前页码
let pageSize = ref(5); //每页显示条数
let pageSizeArray = ref([]); //
let total = ref(0); //每页显示条数
const ruleForm = reactive({
  searchLabelList: null,
  url:null
});
function getNewsList(req){
  articleList(req).then(res=>{
    if (res.code === 200){
      typeName.value = res.data.typeName
      typeUrl.value = res.data.typeUrl
      newsList.value = res.data.articleList
      pageSize.value = res.data.pageSize
      pageSizeArray.value = Array.of(res.data.pageSize)
      total.value = res.data.totalNum
      // console.log("res=>",res)
      // console.log("pageSize=>", pageSize.value)
      // console.log("total=>", total.value)
      // console.log("具体列表",newsList.value)
    }
  })
}
const params = ref({
  bugArticleType:{articleTypeUrl:""},
  pageNum: "1",
});
async function initNewsList(){
  let reqParms = {
    "articleType": "1_2_",
    "isDelete": 0,
  };
  let typeUrl = await getNewsTypeList(reqParms)
  params.value.bugArticleType.articleTypeUrl = typeUrl
  getNewsList(params.value)
}
onMounted(()=>{
  initNewsList();
})
function getNewsTypeList(reqParms) {
  return listType(reqParms).then(res=>{
    if (res.code === 200){
      // console.log("类型",res.rows)
      searchLabelList.value = res.rows
      return res.rows[0].articleTypeUrl;
    }
  })
}

/** 查询Snexplore信息 */

/** 搜索按钮操作 */
function handleQuery() {
  params.value.bugArticleType.articleTypeUrl = url.value
  getNewsList(params.value)
  // console.log("查询参数=>",url.value)
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryForm");
  handleQuery();
}
/** 分页 */
const handleSizeChange = (val) => {
  // console.log(`每页条数=>: ${val}`)
}
/** 当前页码 */
const handleCurrentChange = (val) => {
  params.value.pageNum = val
  getNewsList(params.value)
  // console.log(`跳转页数=>: ${val}`)
}
</script>
<style>

</style>

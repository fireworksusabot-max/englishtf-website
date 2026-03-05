import { defineStore } from 'pinia'

const useArticleInfoStore = defineStore(
  'articleInfo',
  {
    state: () => ({
        articleInfo: {
            "articleContent": "",
            "articleCover": "",
            "articleId": "",
            "articleIntroduction": "",
            "articleSource": "",
            "articleTitle": "",
            "articleTypeId": "",
            "auditStatus": "",
            "clickCount": "",
            "collectCount": "",
            "createBy": "",
            "likeCount": "",
            "params": {},
            "publishTime": "",
            "remark": "",
            "sortWeight": "",
            "tags": "",
        },
    }),
      persist: {
          enabled: true // true 表示开启持久化保存
      },
    actions: {
      // 获取类型
      getArticleInfo() {
        return this.articleInfo
      },
      // 设置类型
      setArticleInfo(value) {
          return new Promise((resolve) => {
              this.articleInfo = value;
              resolve(); // 确保在赋值后继续
          });
      },
      // 清空类型
      cleanArticleInfo() {
          this.articleInfo = {
              articleContent: "",
              articleCover: "",
              articleId: "",
              articleIntroduction: "",
              articleSource: "",
              articleTitle: "",
              articleTypeId: "",
              auditStatus: "",
              clickCount: "",
              collectCount: "",
              createBy: "",
              likeCount: "",
              params: {},
              publishTime: "",
              remark: "",
              sortWeight: "",
              tags: "",
          }
      },
      // 初始类型
      initArticleInfo() {
      }
    }
  })

export default useArticleInfoStore

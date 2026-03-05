import { defineStore } from 'pinia'

const useArticleTypeStore = defineStore(
  'articleType',
  {
    state: () => ({
        articleType: {
            articleTypeId: "",
            articleTypeName:"",
            keyWord: "",
            isShowSearchArticleResult: false
        },
    }),
      persist: {
          enabled: true // true 表示开启持久化保存
      },
    actions: {
      // 获取类型
      getArticleType() {
        return this.articleType
      },
      // 获取关键词
      setKeyWord(keyWord) {
          this.articleType.articleTypeId = ''
          this.articleType.articleTypeName = ''
          this.articleType.isShowSearchArticleResult = true
          this.articleType.keyWord = keyWord
      },
      // 清空关键词
      cleanKeyWord() {
          this.articleType.isShowSearchArticleResult = false
          this.articleType.keyWord = ''
      },
      // 设置类型
      setArticleType(articleTypeId,articleTypeName) {
        this.articleType.articleTypeId = articleTypeId
        this.articleType.articleTypeName = articleTypeName
      },
      // 清空类型
      cleanArticleType() {
        this.articleType = ''
      },
      // 初始类型
      initArticleType() {
      }
    }
  })

export default useArticleTypeStore

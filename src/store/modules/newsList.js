const useNewsListStore = defineStore(
  'newsList',
  {
    state: () => ({
      articleType: ''
    }),
    actions: {
      // 获取类型
      getArticleType() {
        return this.articleType
      },
      // 设置类型
      setArticleType(value) {
        this.articleType = value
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

export default useNewsListStore

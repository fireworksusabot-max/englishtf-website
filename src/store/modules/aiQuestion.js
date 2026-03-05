import { defineStore } from 'pinia'

const useAIQuestionStore = defineStore(
  'aiQuestion',
  {
    state: () => ({
        aiQuestion: {
            "id": "",
            "sourceArticleId": "",
            "title": "",
            "questions": [],
        },
    }),
      persist: {
          enabled: true // true 表示开启持久化保存
      },
    actions: {
      // 获取类型
      getAIQuestion() {
        return this.aiQuestion
      },
      // 设置类型
      setAIQuestion(value) {
          return new Promise((resolve) => {
              this.aiQuestion = value;
              resolve(); // 确保在赋值后继续
          });
      },
      // 清空类型
      cleanAIQuestion() {
          this.aiQuestion = {
              "id": "",
              "sourceArticleId": "",
              "title": "",
              "questions": [],
          }
      },
      // 初始类型
      initAIQuestion() {
      }
    }
  })

export default useAIQuestionStore

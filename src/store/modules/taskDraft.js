import defAva from '@/assets/images/profile.jpg';

const useTaskDraftStore = defineStore(
    'taskDraft',
    {
        state: () => ({
            taskDraft: {
                taskName: '',
                taskDescription: '',
                taskAvatar: '',
                articleId: '',
                questionList: '',
            }
        }),
        actions: {
            // 设置信息
            setTaskDraft(data) {
                this.taskDraft = data
            },
            // 重置信息
            resetTaskDraft() {
                this.taskDraft = {
                    taskName: '',
                    taskDescription: '',
                    taskAvatar: '',
                    articleId: '',
                    questionList: '',
                }
            },
            // 获取信息
            getTaskDraf() {
                const classAvatar = (this.taskAvatar === "" || this.taskAvatar == null) ? defAva : import.meta.env.VITE_APP_BASE_API + this.taskAvatar;
                this.taskDraft.taskAvatar = classAvatar;
            },
        }
    })

export default useTaskDraftStore

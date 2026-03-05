import defAva from '@/assets/images/profile.jpg';

const useTaskInfoStore = defineStore(
    'taskInfo',
    {
        state: () => ({
            taskInfo: {
                taskName: '',
                taskDescription: '',
                taskAvatar: '',
                articleId: '',
                questionList: '',
            }
        }),
        actions: {
            // 设置信息
            setTaskInfo(data) {
                this.taskInfo = data
            },
            // 重置信息
            resetTaskInfo() {
                this.taskInfo = {
                    taskName: '',
                    taskDescription: '',
                    taskAvatar: '',
                    articleId: '',
                    questionList: '',
                }
            },
            // 获取信息
            getTaskInfo() {
                const classAvatar = (this.taskInfo.taskAvatar === "" || this.taskInfo.taskAvatar == null) ? defAva : import.meta.env.VITE_APP_BASE_API + this.taskInfo.taskAvatar;
                this.taskInfo.taskAvatar = classAvatar;
            },
        }
    })

export default useTaskInfoStore

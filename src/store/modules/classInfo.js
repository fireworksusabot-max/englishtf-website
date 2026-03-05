import defAva from '@/assets/images/profile.jpg';

const useClassInfoStore = defineStore(
    'classInfo',
    {
        state: () => ({
            classInfo: {
                classId: '',
                className: '',
                studentNum: '',
                classTeacherName: '',
                classAvatar: '',
                classCode: '',
                createTime: '',
                updateTime: ''
            }
        }),
        actions: {
            // 设置信息
            setClassInfo(data) {
                this.classInfo = data
            },
            // 重置信息
            resetClassInfo() {
                this.classInfo = {
                    classId: '',
                    className: '',
                    studentNum: '',
                    classTeacherName: '',
                    classAvatar: '',
                    classCode: '',
                    createTime: '',
                    updateTime: ''
                }
            },
            // 获取信息
            getClassInfo() {
                const classAvatar = (this.classAvatar === "" || this.classAvatar == null) ? defAva : import.meta.env.VITE_APP_BASE_API + this.classAvatar;
                this.classInfo.classAvatar = classAvatar;
            },
        }
    })

export default useClassInfoStore

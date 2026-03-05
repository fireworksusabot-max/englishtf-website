// 教师-我的空间-菜单
const useTeacherSpaceMenuStore = defineStore(
    'teacherSpaceMenu',
    {
        state: () => ({
            // 我的空间-menuTitle列表
            menuTitles: [],
            // 是否显示班级
            isShowClassList: true
        }),
        actions: {
            // 设置班级显示状态
            setIsShowClassList(value) {
                this.isShowClassList = value;
            },
            // 获取menu列表
            getMenuTitles() {
                return this.menuTitles
            },
            // 添加新的对象
            pushMenuTitleLastItem(newItem) {
                this.menuTitles.push(newItem);
            },
            // 更新
            updateMenuTitleItem(firstIndex, lastIndex) {
                this.menuTitles.splice(firstIndex, this.menuTitles.length - firstIndex);
            },
            // 替换menu列表最后一个对象
            replaceMenuTitleLastItem(item) {
                this.menuTitles = [item];
                // this.menuTitles.splice(this.menuTitles.length - 1, 1, item);
            },
            // 删除menu列表最后一个对象
            deleteMenuTitleLastItem() {
                this.menuTitles.splice(this.menuTitles.length - 1, 1);
            },
            // 清空menu列表
            cleanMenuTitles() {
                this.menuTitles = []
            },
        }
    })

export default useTeacherSpaceMenuStore

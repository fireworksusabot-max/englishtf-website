/** 学生信息管理 */
import request from '@/utils/request';


/**
 * 修改学生信息
 * @param data 班级信息
 * @returns {*}
 */
export function editStuInfo(data) {
    return request({
        method: 'put',
        url: '/classGroupManage/classStudentInfo/editStuInfo',
        data: data
    })
}

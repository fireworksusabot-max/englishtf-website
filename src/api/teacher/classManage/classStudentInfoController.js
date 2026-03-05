/** [教师]班组管理模块_班级学生信息管理 */
import request from '@/utils/request';

/**
 * 通过班级Code创建学生信息
 * @param query 班级信息
 * @returns {*}
 */
export function createStudentInfoByClsCode(query) {
    return request({
        url: '/classGroupManage/classStudentInfo/createStudentInfoByClsCode',
        method: 'post',
        data: query
    })
}

/**
 * 初始化密码
 * @param query
 * @returns {*}
 */
export function initStuPsw(query) {
    return request({
        url: '/classGroupManage/classStudentInfo/initStuPsw',
        method: 'post',
        data: query
    })
}

/**
 * 查询班级学生列表
 * @param classId 班级ID
 * @returns {*}
 */
export function getClassInfoList(query) {
    return request({
        url: '/classGroupManage/classStudentInfo/getClassStudentList',
        method: 'post',
        data: query
    })
}

/**
 * 修改班级学生状态[正常; 封禁(该生接收不到该班教师发布任何小组的作业)]
 * @param data
 *
 * classId                  班级ID                                        integer(int64)
 * studentAccountStatus     学生账号状态(0:正常; 1:封禁[接收不到班级的任务]      string
 * studentId                学生ID                                        integer(int64)
 * @returns {*}
 */
export function editStudentStatue(data) {
    return request({
        method: 'put',
        url: '/classGroupManage/classStudentInfo/editStudentStatue',
        data: data
    })
}

/**
 * 删除班级学生
 * @param data
 *
 * classId      班级ID        Long
 * studentId    学生ID        Long
 * @returns {*}
 */
export function deleteClassStudent(data) {
    return request({
        method: 'delete',
        url: '/classGroupManage/classStudentInfo/deleteClassStudent',
        data:data
    })
}

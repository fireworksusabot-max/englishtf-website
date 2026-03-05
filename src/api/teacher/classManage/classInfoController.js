/** [教师]班组管理模块_班级信息管理 */
import request from '@/utils/request';

/**
 * 通过班级Code申请加入班级
 * @param query 班级信息
 * {
 *     "classCode": // 班级Code
 * }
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
 * 创建低年级学生信息
 * @param query
 * @returns {*}
 */
export function createLowerGradeStudentInfo(query) {
    return request({
        url: '/classGroupManage/classStudentInfo/createLowerGradeStudentInfo',
        method: 'post',
        data: query
    })
}

export function createClassInfo(query) {
    return request({
        url: '/classGroupManage/classInfo',
        method: 'post',
        data: query
    })
}

/**
 * 查询班级信息列表
 * @param query 班级信息
 * @returns {*}
 */
export function getClassInfoList(query) {
    return request({
        url: '/classGroupManage/classInfo/list',
        method: 'get',
        params: query
    })
}

/**
 * 学生_查询个人的班级信息列表
 * @returns {*}
 */
export function getPersonClassList() {
    return request({
        url: '/classGroupManage/classInfo/getPersonClassList',
        method: 'get'
    })
}

/**
 * 根据用户ID查询班级信息列表
 * @returns {*}
 */
export function getClassInfoListByUserId() {
    return request({
        url: '/classGroupManage/classInfo/getClassInfoListByUserId',
        method: 'get',
    })
}

/**
 * 修改班级信息
 * @param data 班级信息
 * @returns {*}
 */
export function editClass(data) {
    return request({
        method: 'put',
        url: '/classGroupManage/classInfo',
        data: data
    })
}

/**
 * 踢出班级信息
 * @param classId 班级ID
 * @returns {*}
 */
export function removeClass(classId) {
    return request({
        method: 'delete',
        url: '/classGroupManage/classInfo/' + classId,
    })
}

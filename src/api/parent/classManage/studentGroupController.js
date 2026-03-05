/** [教师]班组管理模块_班级学生兴趣小组管理 */
import request from '@/utils/request';

/**
 * 学生加入兴趣小组
 * @param query
 *
 * classId              班级ID               Long
 * studentGroupMap      学生小组ID列表        Map<Long,List<Long>>
 * @returns {*}
 */
export function studentAddGroup(query) {
    return request({
        url: '/classGroupManage/studentGroup',
        method: 'post',
        data: query
    })
}

/**
 * 查询班级学生小组列表
 * @param classId 班级信息
 * @returns {*}
 */
export function getClassInfoList(classId) {
    return request({
        url: '/classGroupManage/studentGroup/getStudentGroupList/' + classId,
        method: 'get',
        params: query
    })
}


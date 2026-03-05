/** [教师]_班组管理_班级兴趣小组信息管理 */
import request from '@/utils/request';

/**
 * 添加小组
 * @param query 小组信息
 *
 * groupName     小组名称        String
 * classId      所属班级ID       Long
 * @returns {*}
 */
export function createGroup(query) {
    return request({
        url: '/classGroupManage/classGroupInfo',
        method: 'post',
        data: query
    })
}

/**
 * 查询班级兴趣小组信息列表
 * @param classId 班级ID
 * @returns {*}
 */
export function getClassGroupInfoListByClassId(classId) {
    return request({
        url: '/classGroupManage/classGroupInfo/getClassGroupInfoListByClassId/' + classId,
        method: 'get',
        params: query
    })
}


/**
 * 删除小组信息
 * @param groupId 小组ID
 * @returns {*}
 */
export function removeClass(groupId) {
    return request({
        method: 'delete',
        url: '/classGroupManage/classGroupInfo/' + groupId,
    })
}

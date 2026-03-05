import request from '@/utils/request';

/***
 * 不同角色获取班级申请列表
 * @returns {*}
 */
export function getClassRequestList() {
    return request({
        url: '/classRequest/getClassRequestList',
        method: 'get'
    })
}

/**
 * 审核班级申请
 * @param query
 * {
 *     "id":    // 申请id
 *     "state": // 申请状态【int】
 * }
 * @returns {*}
 */
export function editClassRequestState(query) {
    return request({
        url: '/classRequest/editClassRequestState',
        method: 'post',
        data: query
    })
}



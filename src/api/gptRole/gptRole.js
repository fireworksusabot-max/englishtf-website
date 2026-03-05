import request from '@/utils/request'

// 获取GPTRole角色列表
export function getGPTRoleList(query) {
    return request({
        method: 'GET',
        url: '/gptRole/list',
        query: query
    })
}


/**
 * 修改GPTRole角色列表
 * GptRole = {
 *     createTime?: string;
 *     gptId?: number;
 *     gptState?: number;
 *     gptWord?: string;
 *     isDelete?: number;
 *     updateTime?: string;
 * }
 * @param query
 * @returns {*}
 */
export function editGPTRole(query) {
    return request({
        method: 'PUT',
        url: '/gptRole',
        data: query
    })
}

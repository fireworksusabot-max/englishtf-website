import request from '@/utils/request'

// [任务信息]_新增任务
export function addTask(data) {
    return request({
        url: '/taskInfo',
        method: 'post',
        data: data
    })
}

// [任务信息]_查询任务信息列表
export function getTaskInfoList(query) {
    return request({
        url: '/taskInfo/list',
        method: 'get',
        params: query
    })
}

// [任务信息]_学业上查询个人任务信息列表
export function getPersonTaskInfoList(query) {
    return request({
        url: '/taskInfo/getPersonTaskInfoList',
        method: 'get',
        params: query
    })
}

// [任务信息]_查询具体的任务文章信息
export function getTaskArticleInfo(id) {
    return request({
        url: '/taskInfo/getTaskArticleInfo/'+id,
        method: 'get',
    })
}

// [任务信息]_查询具体的任务信息
export function getTaskInfo(id) {
    return request({
        url: '/taskInfo/'+id,
        method: 'get',
    })
}

// [任务信息]_修改任务信息
export function editTaskInfo(data) {
    return request({
        url: '/taskInfo',
        method: 'put',
        data: data
    })
}

// [任务信息]_删除任务信息
export function deleteTaskInfo(id) {
    return request({
        url: '/taskInfo/'+id,
        method: 'delete'
    })
}

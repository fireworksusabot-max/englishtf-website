import request from '@/utils/request'

// [任务草稿]_新增任务草稿
export function addTaskDraft(data) {
    return request({
        url: '/taskDraft',
        method: 'post',
        data: data
    })
}

// [任务草稿]_查询任务草稿列表
export function getTaskDraftList(query) {
    return request({
        url: '/taskDraft/list',
        method: 'get',
        params: query
    })
}

// [任务草稿]_查询具体的任务草稿
export function getTaskDraft(id) {
    return request({
        url: '/taskDraft/'+id,
        method: 'get',
    })
}

// [任务草稿]_修改任务草稿
export function editTaskDraft(data) {
    return request({
        url: '/taskDraft',
        method: 'put',
        data: data
    })
}

// [任务草稿]_删除任务草稿
export function deleteTaskDraft(id) {
    return request({
        url: '/taskDraft/'+id,
        method: 'delete'
    })
}

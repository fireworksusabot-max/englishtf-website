import request from '@/utils/request'

// [任务发布]_新增任务发布
export function addTaskPublish(data) {
    return request({
        url: '/taskPublish',
        method: 'post',
        data: data
    })
}

// [任务发布]_查询班级学生_任务完成情况列表
export function getClassStuPublishList(data) {
    return request({
        url: '/taskPublish/getClassStuPublishList',
        method: 'post',
        data: data
    })
}

// [任务发布]_查询班级任务学生学情列表
export function getTaskPublishConditionList(query) {
    return request({
        url: '/taskPublish/getTaskPublishConditionList',
        method: 'get',
        params: query
    })
}
// [任务发布]教师_获取具体学生学情
export function getTaskPublishConditionForTea(query) {
    return request({
        url: '/taskPublish/getTaskPublishConditionForTea',
        method: 'get',
        params: query
    })
}

// 学生_获取具体学生个人的任务学情
export function getTaskPublishArticleStu(data) {
    return request({
        url: '/taskPublish/getTaskPublishArticleStu',
        method: 'post',
        data: data
    })
}
// 学生_提交任务发布
export function submitHomeWork(data) {
    return request({
        url: '/taskPublish/submitHomeWork',
        method: 'post',
        data: data
    })
}

// [任务发布]_查询具体的任务发布
export function getTaskPublish(id) {
    return request({
        url: '/taskPublish/'+id,
        method: 'get',
    })
}

// [任务发布]_教师修改任务发布
export function editForTea(data) {
    return request({
        url: '/taskPublish/editForTea',
        method: 'put',
        data: data
    })
}

// [任务发布]_删除任务发布
export function deleteTaskPublish(id) {
    return request({
        url: '/taskPublish/'+id,
        method: 'delete'
    })
}

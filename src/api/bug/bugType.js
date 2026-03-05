import request from '@/utils/request'

// 查询爬虫文章类型列表=>返回表格
export function listType(query) {
    return request({
        url: '/bug/bugType/list',
        method: 'get',
        params: query
    })
}
// 查询爬虫文章类型列表=>返回数据
export function getBugArticleList(data) {
    return request({
        url: '/bug/bugType/getBugArticleList',
        method: 'post',
        data: data
    })
}

// 查询爬虫文章类型详细
export function getType(bugArticleTypeId) {
    return request({
        url: '/bug/bugType/' + bugArticleTypeId,
        method: 'get'
    })
}

// 新增爬虫文章类型
export function addType(data) {
    return request({
        url: '/bug/bugType',
        method: 'post',
        data: data
    })
}

// 修改爬虫文章类型
export function updateType(data) {
    return request({
        url: '/bug/bugType',
        method: 'put',
        data: data
    })
}

// 删除爬虫文章类型
export function delType(bugArticleTypeId) {
    return request({
        url: '/bug/bugType/' + bugArticleTypeId,
        method: 'delete'
    })
}

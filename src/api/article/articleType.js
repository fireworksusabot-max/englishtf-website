import request from '@/utils/request'

// 查询文章类型列表
export function listArticleType(query) {
    return request({
        url: '/article/articleType/list',
        method: 'get',
        params: query
    })
}

// 查询文章类型详细
export function getArticleType(articleTypeId) {
    return request({
        url: '/article/articleType/' + articleTypeId,
        method: 'get'
    })
}

// 新增文章类型
export function addArticleType(data) {
    return request({
        url: '/article/articleType',
        method: 'post',
        data: data
    })
}

// 修改文章类型
export function updateArticleType(data) {
    return request({
        url: '/article/articleType',
        method: 'put',
        data: data
    })
}

// 删除文章类型
export function delArticleType(articleTypeId) {
    return request({
        url: '/article/articleType/' + articleTypeId,
        method: 'delete'
    })
}

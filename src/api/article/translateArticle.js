import request from '@/utils/request'

// 查询文章概述列表
export function listTranslateArticle(query) {
    return request({
        url: '/translateArticle/list',
        method: 'get',
        params: query
    })
}

// 查询文章概述详细
export function getTranslateArticle(translateArticleId) {
    return request({
        url: '/translateArticle/' + translateArticleId,
        method: 'get'
    })
}

// 新增文章概述
export function addTranslateArticle(data) {
    return request({
        url: '/translateArticle',
        method: 'post',
        data: data
    })
}

// 修改文章概述
export function updateTranslateArticle(data) {
    return request({
        url: '/translateArticle',
        method: 'put',
        data: data
    })
}

// 删除文章概述
export function delTranslateArticle(translateArticleId) {
    return request({
        url: '/translateArticle/' + translateArticleId,
        method: 'delete'
    })
}

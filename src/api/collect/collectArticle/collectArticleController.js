import request from '@/utils/request';


/** 添加文章收藏 */
export function addCollectArticle(query) {
    return request({
        url: '/collectArticle',
        method: 'post',
        data: query
    })
}

/** 通过文章ID获取收藏组信息 */
export function getArticleFileGroupListByArticleIdUsingGet(articleId) {
    return request({
        url: '/collectArticle/getArticleFileGroupListByArticleId/'+articleId,
        method: 'get'
    })
}

/** 通过收藏夹组ID获取文章信息 */
export function getArticleListByGroupId(queryParam) {
    return request({
        url: '/collectArticle/getArticleListByGroupId/',
        method: 'get',
        params:queryParam
    })
}

/** 通过文章ID,删除所有收藏夹所收藏的文章 */
export function removeCollectGroupByCollectArticleId(collectArticleId) {
    return request({
        url: '/collectArticle/removeCollectGroupByCollectArticleId/' + collectArticleId ,
        method: 'delete'
    })
}

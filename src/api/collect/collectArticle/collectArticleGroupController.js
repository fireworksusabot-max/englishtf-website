import request from '@/utils/request';

/**
 * 获取文章收藏夹组
 * @param query
 * query: {
 *   'collectArticleFileGroupId': collectArticleFileGroupId, 文章收藏夹组ID
 *   'collectArticleFileGroupName': collectArticleFileGroupName, 文章收藏夹组名
 * },
 * @returns {*}
 */
export function getCollectArticleFileGroup(query) {
    return request({
        method: 'get',
        url: '/collectArticleGroup/list',
        params: query
    })
}

/**
 * 添加文章收藏夹组
 * @param collectArticleGroupAddReq
 *  CollectArticleGroupAddReq = {
 *     collectArticleFileGroupName?: string;
 * }
 * @returns {*}
 */
export function addCollectArticleFileGroup(collectArticleGroupAddReq) {
    return request({
        method: 'post',
        url: '/collectArticleGroup',
        data: collectArticleGroupAddReq
    })
}

/**
 * 删除文章收藏夹组
 * @param collectArticleFileGroupId
 *  collectArticleFileGroupIds: string
 * @returns {*}
 */
export function removeCollectArticleFileGroup(collectArticleFileGroupId) {
    return request({
        method: 'delete',
        url: '/collectArticleGroup/'+collectArticleFileGroupId,
    })
}

/**
 * 通过ID获取文章收藏夹组
 * @param collectArticleFileGroupId
 *  collectArticleFileGroupId: number
 * @returns {*}
 */
export function getCollectArticleGroupById(collectArticleFileGroupId) {
    return request({
        method: 'get',
        url: '/collectArticleGroup/'+collectArticleFileGroupId,
    })
}

/**
 * 修改文章收藏夹组
 * CollectArticleGroupSelectReq = {
 *     collectArticleFileGroupId?: number;
 *     collectArticleFileGroupName?: string;
 * }
 */
export function editCollectArticleFileGroup(data) {
    return request({
        method: 'put',
        url: '/collectArticleGroup',
        data: data
    })
}


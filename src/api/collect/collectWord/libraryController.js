import request from '@/utils/request';

/**
 * 获取个人的字典列表
 */
export function getLibraryList() {
    return request({
        method: 'get',
        url: '/wordCollect/library/getLibraryList'
    })
}
// /**
//  * 获取文章收藏夹组
//  */
// export function getCollectArticleFileGroup(query) {
//     return request({
//         method: 'get',
//         url: '/collectArticleGroup/list',
//         params: query
//     })
// }
//
/**
 * 新增个人词库
 */
export function addLibrary(libraryAddForPersonReq) {
    return request({
        method: 'post',
        url: '/wordCollect/library/addLibrary',
        data: libraryAddForPersonReq
    })
}

/**
 * 根据 libraryId 查询词库
 */
export function getLibraryById(libraryId) {
    return request({
        method: 'get',
        url: '/wordCollect/library/' + libraryId
    })
}

/**
 * 查询自己创建的个人词库
 */
export function getPersonLibraryList() {
    return request({
        method: 'get',
        url: '/wordCollect/library/getPersonLibraryList'
    })
}

/**
 * 根据单词查询个人词库列表
 */
export function getWordLibraryCollectList(wordLibraryCollectQueryReq) {
    return request({
        method: 'post',
        url: '/wordCollect/library/getWordLibraryCollectList',
        data: wordLibraryCollectQueryReq
    })
}

/**
 * 编辑个人词库
 */
export function editLibrary(libraryEditReq) {
    return request({
        method: 'put',
        url: '/wordCollect/library/editLibrary',
        data: libraryEditReq
    })
}

/**
 * 根据libraryId删除词库
 */
export function deleteLibraryByLibraryId(libraryId) {
    return request({
        method: 'delete',
        url: '/wordCollect/library/' + libraryId
    })
}

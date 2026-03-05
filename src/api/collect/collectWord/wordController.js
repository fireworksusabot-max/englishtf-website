import request from '@/utils/request';

/**
 * 根据词库id查询单词列表
 */
export function getWordListByLibraryId(queryParam) {
    return request({
        method: 'get',
        url: '/wordCollect/word/wordList',
        params:queryParam
    })
}

/**
 * 收藏单词到多个词库
 */
export function collectWordToLibrary(collectWordToLibraryDTO) {
    return request({
        method: 'post',
        url: '/wordCollect/word/collectWordToLibrary',
        data: collectWordToLibraryDTO
    })
}

/**
 * 根据词库及单词ID修改单词
 */
export function updateWordLevel(wordLevelUpdateReq) {
    return request({
        method: 'put',
        url: '/wordCollect/word/updateWordLevel',
        data: wordLevelUpdateReq
    })
}

/**
 * 根据词库id及单词ID删除单词
 */
export function deleteWord(wordDeleteReq) {
    return request({
        method: 'delete',
        url: '/wordCollect/word/deleteWord',
        data: wordDeleteReq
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


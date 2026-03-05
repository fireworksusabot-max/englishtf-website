import request from '@/utils/request'

/** 获取生词翻译管理列表 */
export function getWordTranslateList(query) {
    return request({
        url: '/gptWordRole/list',
        method: 'get',
        params: query
    })
}

/** 获取生词翻译管理信息 */
export function getWordTranslateInfo(gptWordId) {
    return request({
        url: '/gptWordRole/' + gptWordId,
        method: 'get'
    })
}

/** 添加生词翻译管理信息 */
export function addWordTranslateInfo(data) {
    return request({
        url: '/gptWordRole',
        method: 'post',
        data: data
    })
}

/** 修改生词翻译管理信息 */
export function updateWordTranslateInfo(data) {
    return request({
        url: '/gptWordRole',
        method: 'put',
        data: data
    })
}

/** 删除生词翻译管理信息 */
export function delWordTranslateInfo(gptWordIds) {
    return request({
        url: '/gptWordRole/' + gptWordIds,
        method: 'delete'
    })
}

/** 百度生词翻译 */
export function wordTranslate(data) {
    return request({
        url: '/wordTranslate/transAPI',
        method: 'post',
        data: data
    })
}

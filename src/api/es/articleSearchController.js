import request from '@/utils/request';

/** 搜索文章 */
export function searchArticles(query) {
    const req = ref({
        "keyWord": query
    })
    return request({
        url: '/article_esearch/search',
        method: 'post',
        data: req.value
    })
}
/** 获取搜索关键词的自动补全建议列表 */
export function getAutoCompletionDataList(query) {
    const req = ref({
        "keyWord": query
    })
    return request({
        url: '/article_esearch/autoCompletionDataList',
        method: 'post',
        data: req.value
    })
}

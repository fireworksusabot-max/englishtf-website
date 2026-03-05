import request from '@/utils/request'

// 查询info信息
export function getArticleInfo(query) {
    return request({
        url: '/bugInfo/getInfo',
        method: 'post',
        data: query
    })
}

// 翻译
export function getArticleInfoTransalte(query) {
    return request({
        url: '/bugInfo/getInfoTransalte',
        method: 'post',
        data: query
    })
}

import request from '@/utils/request'

// 查询snexplores信息
export function getSnexploresInfoByOne(query) {
    return request({
        url: '/snexplores/getSnexploresInfo',
        method: 'post',
        data: query
    })
}

// 翻译
export function getSnexploresInfoByOneAfter(query) {
    return request({
        url: '/snexplores/getArchaeologyAfter',
        method: 'post',
        data: query
    })
}

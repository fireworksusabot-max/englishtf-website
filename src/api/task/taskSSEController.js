import request from '@/utils/request'

// sse连接
// export function subscribe() {
//     return request({
//         url: '/task/sse/subscribe',
//         method: 'get',
//     })
// }
export function subscribe() {
    return new EventSource('/task/sse/subscribe') // 返回 EventSource 对象
}


// sse推流
export function publisher(data) {
    return request({
        url: '/task/sse/publisher',
        method: 'post',
        data: data
    })
}

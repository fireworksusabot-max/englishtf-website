import request from '@/utils/request'

// 查询爬虫具体类型的文章列表
export function articleList(data) {
    return request({
        url: '/bugList/getNewsList',
        method: 'post',
        data: data
    })
}

// 查询爬虫smithsonianmag网站的列表
export function smithsonianmagList(data) {
    return request({
        url: '/bugList/smithsonianmag/getNewsList',
        method: 'post',
        data: data
    })
}

// 查询爬虫snexplores网站的列表
export function snexploresList(data) {
    return request({
        url: '/bugList/snexplores/getNewsList',
        method: 'post',
        data: data
    })
}

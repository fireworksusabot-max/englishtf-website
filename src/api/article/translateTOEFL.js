import request from '@/utils/request'

export function translateTOEFLArticle(data) {
    return request({
        url: '/translate/toefl/translateArticle',
        method: 'post',
        data: data
    })
}

import request from '@/utils/request'


//  查询生词翻译列表
export function getTranslateArticleWordList(word) {
    return request({
        url: '/translateArticleWord/getTranslateArticleWordArray/' + word,
        method: 'get'
    })
}

// 查询生词翻译
export function getTranslateArticleWord(word) {
    return request({
        url: '/translateArticleWord/getTranslateArticleWord/' + word,
        method: 'get',
    })
}

import request from '@/utils/request'

// 查询文章信息列表
export function listArticleInfo(query) {
  return request({
    url: '/article/articleInfo/list',
    method: 'get',
    params: query
  })
}

// 查询已发布文章信息列表
export function publishList(query) {
  return request({
    url: '/article/articleInfo/publishList',
    method: 'get',
    params: query
  })
}

// 查询文章信息详细
export function getArticleInfo(articleId) {
  return request({
    url: '/article/articleInfo/' + articleId,
    method: 'get'
  })
}

// 新增文章信息
export function addArticleInfo(data) {
  return request({
    url: '/article/articleInfo',
    method: 'post',
    data: data
  })
}

// 修改文章信息
export function updateArticleInfo(data) {
  return request({
    url: '/article/articleInfo',
    method: 'put',
    data: data
  })
}

// 删除文章信息
export function delArticleInfo(articleId) {
  return request({
    url: '/article/articleInfo/' + articleId,
    method: 'delete'
  })
}

// ES检索文章信息
export function searchQuestionVOByPage(data) {
  return request({
    url: '/article/articleInfo/searchQuestionVOByPage',
    method: 'post',
    data: data
  })
}

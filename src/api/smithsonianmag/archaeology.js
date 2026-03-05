import request from '@/utils/request'

// 查询Archaeology信息
export function getArchaeologyByOne(query) {
  return request({
    // url: '/smithsonianmag/archaeology/getArchaeology',
    url: '/smithsonianmag/archaeology/getArchaeology',
    method: 'post',
    data: query
  })
}

// 翻译
export function getArchaeologyByOneAfter(query) {
  return request({
    url: '/smithsonianmag/archaeology/getArchaeologyAfter',
    method: 'post',
    data: query
  })
}

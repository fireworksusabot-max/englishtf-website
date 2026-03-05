import request from "@/utils/request";

/** 查询文章热榜列表 */
export function listHotArticlesInfo(query) {
  return request({
    url: "/hotArticles/list",
    method: "get",
    params: query,
  });
}

/** 获取文章热榜详细信息 */
export function getHotArticlesInfo(articleId) {
  return request({
    url: "/hotArticlesInfo/" + articleId,
    method: "get",
  });
}

/** 刷新获取最新热榜文章信息列表*/
export function refreshHotArticlesByUser() {
  return request({
    url: "/hotArticles/refresh",
    method: "get",
  });
}

/** 新增文章热榜 */
export function addHotArticlesInfo(data) {
  return request({
    url: "/hotArticlesInfo",
    method: "post",
    data: data,
  });
}

/** 修改文章热榜 */
export function updateHotArticlesInfo(data) {
  return request({
    url: "/hotArticlesInfo",
    method: "put",
    data: data,
  });
}

/** 删除文章热榜 */
export function delHotArticlesInfo(articleId) {
  return request({
    url: "/hotArticlesInfo/" + articleId,
    method: "delete",
  });
}

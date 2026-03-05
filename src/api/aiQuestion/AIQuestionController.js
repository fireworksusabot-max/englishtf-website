import request from '@/utils/request';


/** 获取AI生成问题 */
export function getAssignmentAiQuestions(query) {
    return request({
        url: '/AIQuestion/getAssignmentAiQuestions',
        method: 'post',
        data: query
    })
}

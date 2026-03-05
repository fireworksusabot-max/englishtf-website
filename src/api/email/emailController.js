import request from '@/utils/request';

/** 发送验证码 */
export function sendVerificationCode(query) {
    return request({
        url: '/email/sendCode',
        method: 'post',
        data: query
    })
}

/** 校验验证码 */
export function verifyCode(query) {
    return request({
        url: '/email/verifyCode',
        method: 'post',
        data: query
    })
}

/** 解绑邮箱 */
export const unbindEmail = () => {
    return request({
        url: '/email/unbindEmail',
        method: 'get'
    })
}



import { get, post, put, del } from './config.js';

// 信件相关 API
const LettersAPI = {
    // 获取信件列表
    getList(params = {}) {
        return get('/letters', params);
    },

    // 获取信件详情
    getById(id) {
        return get(`/letters/${id}`);
    },

    // 创建信件
    create(data) {
        return post('/letters', data);
    },

    // 更新信件
    update(id, data) {
        return put(`/letters/${id}`, data);
    },

    // 删除信件
    delete(id) {
        return del(`/letters/${id}`);
    },

    // 下发信件
    dispatch(id, targetDepartmentId, remark = '') {
        return post(`/letters/${id}/dispatch`, {
            target_department_id: targetDepartmentId,
            remark
        });
    },

    // 处理信件
    handle(id, result, attachmentIds = [], remark = '') {
        return post(`/letters/${id}/handle`, {
            result,
            attachment_ids: attachmentIds,
            remark
        });
    },

    // 审核信件
    review(id, approved, remark = '') {
        return post(`/letters/${id}/review`, {
            approved,
            remark
        });
    },

    // 退回信件
    returnLetter(id, remark) {
        return post(`/letters/${id}/return`, { remark });
    },

    // 标记无效
    markInvalid(id, reason) {
        return post(`/letters/${id}/invalid`, { reason });
    },

    // 申请延期
    delay(id, delayDays, reason) {
        return post(`/letters/${id}/delay`, {
            delay_days: delayDays,
            reason
        });
    },

    // 上传附件
    uploadAttachment(file, type = 'OTHER') {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);
        
        return fetch(`${API_CONFIG.BASE_URL}/letters/attachments`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
        }).then(res => res.json());
    }
};

export default LettersAPI;

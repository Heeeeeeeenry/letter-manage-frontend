import { get, post, put, del } from './config.js';

// 单位相关 API
const DepartmentsAPI = {
    // 获取单位列表
    getList(parentId = null, level = 0) {
        const params = {};
        if (parentId) params.parent_id = parentId;
        if (level > 0) params.level = level;
        return get('/departments', params);
    },

    // 获取单位详情
    getById(id) {
        return get(`/departments/${id}`);
    },

    // 创建单位
    create(data) {
        return post('/departments', data);
    },

    // 更新单位
    update(id, data) {
        return put(`/departments/${id}`, data);
    },

    // 删除单位
    delete(id) {
        return del(`/departments/${id}`);
    },

    // 获取子单位
    getChildren(parentId) {
        return get(`/departments/${parentId}/children`);
    },

    // 获取可下发的单位列表
    getDispatchable() {
        return get('/departments/dispatchable');
    }
};

export default DepartmentsAPI;

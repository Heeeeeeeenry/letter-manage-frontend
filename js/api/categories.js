import { get, post, put, del } from './config.js';

// 分类相关 API
const CategoriesAPI = {
    // 获取分类列表
    getList(isActive = null) {
        const params = {};
        if (isActive !== null) params.is_active = isActive;
        return get('/categories', params);
    },

    // 获取分类详情
    getById(id) {
        return get(`/categories/${id}`);
    },

    // 创建分类
    create(data) {
        return post('/categories', data);
    },

    // 更新分类
    update(id, data) {
        return put(`/categories/${id}`, data);
    },

    // 删除分类
    delete(id) {
        return del(`/categories/${id}`);
    }
};

export default CategoriesAPI;

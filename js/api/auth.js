import { get, post } from './config.js';

// 认证相关 API
const AuthAPI = {
    // 登录
    login(policeNumber, password) {
        return post('/auth/login', { police_number: policeNumber, password });
    },

    // 登出
    logout() {
        return post('/auth/logout');
    },

    // 刷新 Token
    refreshToken(refreshToken) {
        return post('/auth/refresh', { refresh_token: refreshToken });
    },

    // 获取当前用户信息
    getCurrentUser() {
        return get('/auth/me');
    }
};

export default AuthAPI;

// 本地存储工具类
const Storage = {
    // Token 相关
    setToken(token) {
        localStorage.setItem('token', token);
    },

    getToken() {
        return localStorage.getItem('token');
    },

    removeToken() {
        localStorage.removeItem('token');
    },

    // Refresh Token 相关
    setRefreshToken(token) {
        localStorage.setItem('refreshToken', token);
    },

    getRefreshToken() {
        return localStorage.getItem('refreshToken');
    },

    removeRefreshToken() {
        localStorage.removeItem('refreshToken');
    },

    // 用户信息
    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    },

    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    removeUser() {
        localStorage.removeItem('user');
    },

    // 清除所有存储
    clear() {
        localStorage.clear();
    }
};

export default Storage;

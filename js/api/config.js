// API 配置
const API_CONFIG = {
    BASE_URL: 'http://localhost:8080/api/v1',
    TIMEOUT: 30000,
    HEADERS: {
        'Content-Type': 'application/json'
    }
};

// 请求拦截器
function requestInterceptor(config) {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers = config.headers || {};
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
}

// 响应拦截器
function responseInterceptor(response) {
    if (!response.ok) {
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            window.location.href = '/pages/login.html';
        }
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
}

// 统一请求方法
async function request(url, options = {}) {
    const config = requestInterceptor({
        ...options,
        headers: {
            ...API_CONFIG.HEADERS,
            ...options.headers
        }
    });

    const fullUrl = url.startsWith('http') ? url : `${API_CONFIG.BASE_URL}${url}`;
    
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
        
        const response = await fetch(fullUrl, {
            ...config,
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return responseInterceptor(response);
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('请求超时');
        }
        throw error;
    }
}

// GET 请求
function get(url, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const fullUrl = queryString ? `${url}?${queryString}` : url;
    return request(fullUrl, { method: 'GET' });
}

// POST 请求
function post(url, data = {}) {
    return request(url, {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

// PUT 请求
function put(url, data = {}) {
    return request(url, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

// DELETE 请求
function del(url) {
    return request(url, { method: 'DELETE' });
}

export { API_CONFIG, request, get, post, put, del };

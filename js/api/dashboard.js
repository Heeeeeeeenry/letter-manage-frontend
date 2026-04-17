import { get } from './config.js';

// 仪表盘/工作台相关 API
const DashboardAPI = {
    // 获取统计数据
    getStatistics(startTime = '', endTime = '', departmentId = null) {
        const params = {};
        if (startTime) params.start_time = startTime;
        if (endTime) params.end_time = endTime;
        if (departmentId) params.department_id = departmentId;
        return get('/dashboard/statistics', params);
    },

    // 获取下发工作台数据
    getDispatchWorkbench() {
        return get('/dashboard/dispatch');
    },

    // 获取处理工作台数据
    getHandleWorkbench() {
        return get('/dashboard/handle');
    },

    // 获取审核工作台数据
    getReviewWorkbench() {
        return get('/dashboard/review');
    }
};

export default DashboardAPI;

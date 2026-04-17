// 格式化工具类
const FormatUtils = {
    // 格式化日期时间
    formatDateTime(date, format = 'YYYY-MM-DD HH:mm:ss') {
        if (!date) return '-';
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hour = String(d.getHours()).padStart(2, '0');
        const minute = String(d.getMinutes()).padStart(2, '0');
        const second = String(d.getSeconds()).padStart(2, '0');

        return format
            .replace('YYYY', year)
            .replace('MM', month)
            .replace('DD', day)
            .replace('HH', hour)
            .replace('mm', minute)
            .replace('ss', second);
    },

    // 格式化日期
    formatDate(date) {
        return this.formatDateTime(date, 'YYYY-MM-DD');
    },

    // 格式化文件大小
    formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },

    // 信件状态映射
    getLetterStatusText(status) {
        const statusMap = {
            'PREPROCESSING': '预处理',
            'DISPATCHED_TO_DISTRICT': '已下发至分县局/支队',
            'DISPATCHED_TO_UNIT': '已下发至处理单位',
            'PROCESSING': '处理中',
            'PENDING_DISTRICT_REVIEW': '待分县局/支队审核',
            'PENDING_CITY_REVIEW': '待市局审核',
            'COMPLETED': '已办结',
            'RETURNED': '已退回',
            'DELAYED': '已延期'
        };
        return statusMap[status] || status;
    },

    // 获取状态样式类
    getLetterStatusClass(status) {
        const classMap = {
            'PREPROCESSING': 'status-preprocessing',
            'DISPATCHED_TO_DISTRICT': 'status-dispatched',
            'DISPATCHED_TO_UNIT': 'status-dispatched',
            'PROCESSING': 'status-processing',
            'PENDING_DISTRICT_REVIEW': 'status-pending',
            'PENDING_CITY_REVIEW': 'status-pending',
            'COMPLETED': 'status-completed',
            'RETURNED': 'status-returned',
            'DELAYED': 'status-delayed'
        };
        return classMap[status] || '';
    },

    // 操作类型映射
    getOperationTypeText(type) {
        const typeMap = {
            'CREATE': '创建',
            'DISPATCH': '下发',
            'HANDLE': '处理',
            'REVIEW': '审核',
            'RETURN': '退回',
            'DELAY': '延期',
            'INVALID': '标记无效'
        };
        return typeMap[type] || type;
    },

    // 权限级别映射
    getPermissionLevelText(level) {
        const levelMap = {
            'CITY': '市局',
            'DISTRICT': '分县局/支队',
            'POLICE': '基层民警'
        };
        return levelMap[level] || level;
    }
};

export default FormatUtils;

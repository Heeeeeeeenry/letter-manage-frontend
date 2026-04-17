import DashboardAPI from '../../../api/dashboard.js';
import FormatUtils from '../../../utils/format.js';

// 首页/仪表盘
export default class HomePage {
    constructor(container, user) {
        this.container = container;
        this.user = user;
        this.init();
    }

    async init() {
        this.render();
        await this.loadData();
    }

    render() {
        this.container.innerHTML = `
            <div class="stats-grid" id="statsGrid">
                <!-- 统计卡片将动态加载 -->
            </div>
            <div class="workbench-section">
                <div class="section-header">
                    <h3 class="section-title">快捷入口</h3>
                </div>
                <div class="section-body">
                    <div class="quick-actions">
                        <button class="btn btn-primary" data-action="dispatch">
                            <span>📤</span> 下发信件
                        </button>
                        <button class="btn btn-success" data-action="handle">
                            <span>📝</span> 处理信件
                        </button>
                        <button class="btn btn-warning" data-action="review">
                            <span>🔍</span> 审核信件
                        </button>
                        <button class="btn btn-default" data-action="letters">
                            <span>📨</span> 查看全部
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
    }

    bindEvents() {
        this.container.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                // 触发自定义事件，让父页面切换
                document.dispatchEvent(new CustomEvent('switchPage', { detail: action }));
            });
        });
    }

    async loadData() {
        try {
            const response = await DashboardAPI.getStatistics();
            if (response.code === 200) {
                this.renderStats(response.data);
            }
        } catch (error) {
            console.error('加载统计数据失败:', error);
        }
    }

    renderStats(data) {
        const statsGrid = document.getElementById('statsGrid');
        if (!statsGrid) return;

        const stats = [
            { title: '信件总数', value: data.total_letters || 0, icon: '📨', color: 'blue' },
            { title: '待处理', value: (data.preprocessing || 0) + (data.dispatched || 0) + (data.processing || 0), icon: '⏳', color: 'orange' },
            { title: '待审核', value: data.pending_review || 0, icon: '🔍', color: 'red' },
            { title: '已办结', value: data.completed || 0, icon: '✅', color: 'green' }
        ];

        statsGrid.innerHTML = stats.map(stat => `
            <div class="stat-card">
                <div class="stat-header">
                    <span class="stat-title">${stat.title}</span>
                    <div class="stat-icon ${stat.color}">${stat.icon}</div>
                </div>
                <div class="stat-value">${stat.value}</div>
                <div class="stat-trend">实时统计</div>
            </div>
        `).join('');
    }
}

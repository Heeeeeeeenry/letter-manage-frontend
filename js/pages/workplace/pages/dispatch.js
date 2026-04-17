import DashboardAPI from '../../../api/dashboard.js';
import LettersAPI from '../../../api/letters.js';
import FormatUtils from '../../../utils/format.js';

// 下发工作台
export default class DispatchPage {
    constructor(container, user) {
        this.container = container;
        this.user = user;
        this.letters = [];
        this.departments = [];
        this.init();
    }

    async init() {
        this.render();
        await this.loadData();
    }

    render() {
        this.container.innerHTML = `
            <div class="workbench-section">
                <div class="section-header">
                    <h3 class="section-title">待下发信件</h3>
                    <span class="badge" id="letterCount">0</span>
                </div>
                <div class="section-body">
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>信件编号</th>
                                    <th>群众姓名</th>
                                    <th>来信渠道</th>
                                    <th>诉求内容</th>
                                    <th>来信时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody id="dispatchTable">
                                <tr><td colspan="6" class="text-center">加载中...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    }

    async loadData() {
        try {
            const response = await DashboardAPI.getDispatchWorkbench();
            if (response.code === 200) {
                this.letters = response.data.letters || [];
                this.departments = response.data.can_dispatch_to || [];
                this.renderLetters();
            }
        } catch (error) {
            console.error('加载下发工作台数据失败:', error);
            document.getElementById('dispatchTable').innerHTML = 
                '<tr><td colspan="6" class="text-center">加载失败</td></tr>';
        }
    }

    renderLetters() {
        const tbody = document.getElementById('dispatchTable');
        const countEl = document.getElementById('letterCount');
        
        if (countEl) {
            countEl.textContent = this.letters.length;
        }

        if (this.letters.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">暂无待下发信件</td></tr>';
            return;
        }

        tbody.innerHTML = this.letters.map(letter => `
            <tr>
                <td>${letter.letter_number}</td>
                <td>${letter.citizen_name}</td>
                <td>${letter.channel}</td>
                <td class="content-preview" title="${letter.content || ''}">${this.truncate(letter.content, 30)}</td>
                <td>${FormatUtils.formatDateTime(letter.letter_time)}</td>
                <td class="actions">
                    <button class="btn btn-sm btn-primary" onclick="dispatchLetter(${letter.id})">下发</button>
                    <button class="btn btn-sm btn-default" onclick="viewLetterDetail(${letter.id})">查看</button>
                </td>
            </tr>
        `).join('');
    }

    truncate(text, length) {
        if (!text) return '-';
        return text.length > length ? text.substring(0, length) + '...' : text;
    }
}

// 全局函数
window.dispatchLetter = async (letterId) => {
    // TODO: 显示下发选择单位的模态框
    console.log('下发信件:', letterId);
};

window.viewLetterDetail = (letterId) => {
    console.log('查看信件详情:', letterId);
};

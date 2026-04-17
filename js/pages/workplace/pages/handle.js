import DashboardAPI from '../../../api/dashboard.js';
import LettersAPI from '../../../api/letters.js';
import FormatUtils from '../../../utils/format.js';

// 处理工作台
export default class HandlePage {
    constructor(container, user) {
        this.container = container;
        this.user = user;
        this.letters = [];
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
                    <h3 class="section-title">待处理信件</h3>
                    <span class="badge" id="handleCount">0</span>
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
                                    <th>状态</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody id="handleTable">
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
            const response = await DashboardAPI.getHandleWorkbench();
            if (response.code === 200) {
                this.letters = response.data.letters || [];
                this.renderLetters();
            }
        } catch (error) {
            console.error('加载处理工作台数据失败:', error);
            document.getElementById('handleTable').innerHTML = 
                '<tr><td colspan="6" class="text-center">加载失败</td></tr>';
        }
    }

    renderLetters() {
        const tbody = document.getElementById('handleTable');
        const countEl = document.getElementById('handleCount');
        
        if (countEl) {
            countEl.textContent = this.letters.length;
        }

        if (this.letters.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">暂无待处理信件</td></tr>';
            return;
        }

        tbody.innerHTML = this.letters.map(letter => `
            <tr>
                <td>${letter.letter_number}</td>
                <td>${letter.citizen_name}</td>
                <td>${letter.channel}</td>
                <td class="content-preview" title="${letter.content || ''}">${this.truncate(letter.content, 30)}</td>
                <td>
                    <span class="status-tag ${FormatUtils.getLetterStatusClass(letter.status)}">
                        ${FormatUtils.getLetterStatusText(letter.status)}
                    </span>
                </td>
                <td class="actions">
                    <button class="btn btn-sm btn-primary" onclick="handleLetter(${letter.id})">处理</button>
                    <button class="btn btn-sm btn-warning" onclick="delayLetter(${letter.id})">延期</button>
                    <button class="btn btn-sm btn-default" onclick="viewHandleDetail(${letter.id})">查看</button>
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
window.handleLetter = (letterId) => {
    console.log('处理信件:', letterId);
};

window.delayLetter = (letterId) => {
    console.log('申请延期:', letterId);
};

window.viewHandleDetail = (letterId) => {
    console.log('查看处理详情:', letterId);
};

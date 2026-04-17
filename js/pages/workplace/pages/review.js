import DashboardAPI from '../../../api/dashboard.js';
import LettersAPI from '../../../api/letters.js';
import FormatUtils from '../../../utils/format.js';

// 核查工作台
export default class ReviewPage {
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
                    <h3 class="section-title">待审核信件</h3>
                    <span class="badge" id="reviewCount">0</span>
                </div>
                <div class="section-body">
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>信件编号</th>
                                    <th>群众姓名</th>
                                    <th>来信渠道</th>
                                    <th>处理结果</th>
                                    <th>提交时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody id="reviewTable">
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
            const response = await DashboardAPI.getReviewWorkbench();
            if (response.code === 200) {
                this.letters = response.data.letters || [];
                this.renderLetters();
            }
        } catch (error) {
            console.error('加载审核工作台数据失败:', error);
            document.getElementById('reviewTable').innerHTML = 
                '<tr><td colspan="6" class="text-center">加载失败</td></tr>';
        }
    }

    renderLetters() {
        const tbody = document.getElementById('reviewTable');
        const countEl = document.getElementById('reviewCount');
        
        if (countEl) {
            countEl.textContent = this.letters.length;
        }

        if (this.letters.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">暂无待审核信件</td></tr>';
            return;
        }

        tbody.innerHTML = this.letters.map(letter => `
            <tr>
                <td>${letter.letter_number}</td>
                <td>${letter.citizen_name}</td>
                <td>${letter.channel}</td>
                <td class="content-preview">${letter.result || '-'}</td>
                <td>${FormatUtils.formatDateTime(letter.updated_at)}</td>
                <td class="actions">
                    <button class="btn btn-sm btn-success" onclick="approveLetter(${letter.id})">通过</button>
                    <button class="btn btn-sm btn-danger" onclick="rejectLetter(${letter.id})">退回</button>
                    <button class="btn btn-sm btn-default" onclick="viewReviewDetail(${letter.id})">查看</button>
                </td>
            </tr>
        `).join('');
    }
}

// 全局函数
window.approveLetter = async (letterId) => {
    if (!confirm('确定审核通过这封信件吗？')) return;
    
    try {
        const response = await LettersAPI.review(letterId, true, '审核通过');
        if (response.code === 200) {
            location.reload();
        } else {
            alert(response.message || '审核失败');
        }
    } catch (error) {
        alert('审核失败: ' + error.message);
    }
};

window.rejectLetter = (letterId) => {
    const remark = prompt('请输入退回原因：');
    if (!remark) return;
    
    LettersAPI.review(letterId, false, remark)
        .then(response => {
            if (response.code === 200) {
                location.reload();
            } else {
                alert(response.message || '退回失败');
            }
        })
        .catch(error => {
            alert('退回失败: ' + error.message);
        });
};

window.viewReviewDetail = (letterId) => {
    console.log('查看审核详情:', letterId);
};

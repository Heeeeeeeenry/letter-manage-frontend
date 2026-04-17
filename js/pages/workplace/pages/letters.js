import LettersAPI from '../../../api/letters.js';
import CategoriesAPI from '../../../api/categories.js';
import FormatUtils from '../../../utils/format.js';

// 信件管理页面
export default class LettersPage {
    constructor(container, user) {
        this.container = container;
        this.user = user;
        this.letters = [];
        this.pagination = { page: 1, page_size: 10, total: 0 };
        this.filters = {};
        this.init();
    }

    async init() {
        this.render();
        await this.loadCategories();
        await this.loadLetters();
    }

    render() {
        this.container.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <!-- 搜索表单 -->
                    <div class="search-form">
                        <div class="form-group">
                            <label class="form-label">关键词</label>
                            <input type="text" class="form-control" id="keyword" placeholder="群众姓名/手机号/信件编号">
                        </div>
                        <div class="form-group">
                            <label class="form-label">状态</label>
                            <select class="form-control" id="status">
                                <option value="">全部状态</option>
                                <option value="PREPROCESSING">预处理</option>
                                <option value="DISPATCHED_TO_DISTRICT">已下发至分县局</option>
                                <option value="DISPATCHED_TO_UNIT">已下发至单位</option>
                                <option value="PROCESSING">处理中</option>
                                <option value="PENDING_DISTRICT_REVIEW">待分县局审核</option>
                                <option value="PENDING_CITY_REVIEW">待市局审核</option>
                                <option value="COMPLETED">已办结</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">分类</label>
                            <select class="form-control" id="category">
                                <option value="">全部分类</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">来信渠道</label>
                            <select class="form-control" id="channel">
                                <option value="">全部渠道</option>
                                <option value="12345热线">12345热线</option>
                                <option value="12389热线">12389热线</option>
                                <option value="局长信箱">局长信箱</option>
                                <option value="信访">信访</option>
                                <option value="其他">其他</option>
                            </select>
                        </div>
                        <div class="form-group search-actions">
                            <button class="btn btn-primary" id="searchBtn">查询</button>
                            <button class="btn btn-default" id="resetBtn">重置</button>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="mb-16">
                        <button class="btn btn-primary" id="createBtn">+ 新建信件</button>
                    </div>

                    <!-- 数据表格 -->
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>信件编号</th>
                                    <th>群众姓名</th>
                                    <th>来信渠道</th>
                                    <th>分类</th>
                                    <th>状态</th>
                                    <th>来信时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody id="lettersTable">
                                <!-- 动态加载 -->
                            </tbody>
                        </table>
                    </div>

                    <!-- 分页 -->
                    <div class="pagination" id="pagination">
                        <!-- 动态加载 -->
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
    }

    bindEvents() {
        // 搜索
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.filters = {
                keyword: document.getElementById('keyword').value,
                status: document.getElementById('status').value,
                category_id: document.getElementById('category').value,
                channel: document.getElementById('channel').value
            };
            this.pagination.page = 1;
            this.loadLetters();
        });

        // 重置
        document.getElementById('resetBtn').addEventListener('click', () => {
            document.getElementById('keyword').value = '';
            document.getElementById('status').value = '';
            document.getElementById('category').value = '';
            document.getElementById('channel').value = '';
            this.filters = {};
            this.pagination.page = 1;
            this.loadLetters();
        });

        // 新建
        document.getElementById('createBtn').addEventListener('click', () => {
            this.showCreateModal();
        });
    }

    async loadCategories() {
        try {
            const response = await CategoriesAPI.getList(true);
            if (response.code === 200) {
                const select = document.getElementById('category');
                response.data.forEach(cat => {
                    const option = document.createElement('option');
                    option.value = cat.id;
                    option.textContent = cat.full_name;
                    select.appendChild(option);
                });
            }
        } catch (error) {
            console.error('加载分类失败:', error);
        }
    }

    async loadLetters() {
        try {
            const params = {
                page: this.pagination.page,
                page_size: this.pagination.page_size,
                ...this.filters
            };

            const response = await LettersAPI.getList(params);
            if (response.code === 200) {
                this.letters = response.data.list || [];
                this.pagination.total = response.data.total || 0;
                this.renderLetters();
                this.renderPagination();
            }
        } catch (error) {
            console.error('加载信件列表失败:', error);
            this.showMessage('加载失败，请稍后重试', 'error');
        }
    }

    renderLetters() {
        const tbody = document.getElementById('lettersTable');
        if (!tbody) return;

        if (this.letters.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">暂无数据</td></tr>';
            return;
        }

        tbody.innerHTML = this.letters.map(letter => `
            <tr>
                <td>${letter.letter_number}</td>
                <td>${letter.citizen_name}</td>
                <td>${letter.channel}</td>
                <td>${letter.category?.full_name || '-'}</td>
                <td>
                    <span class="status-tag ${FormatUtils.getLetterStatusClass(letter.status)}">
                        ${FormatUtils.getLetterStatusText(letter.status)}
                    </span>
                </td>
                <td>${FormatUtils.formatDateTime(letter.letter_time)}</td>
                <td class="actions">
                    <button class="btn btn-sm btn-default" onclick="viewLetter(${letter.id})">查看</button>
                    ${this.canEdit(letter) ? `<button class="btn btn-sm btn-primary" onclick="editLetter(${letter.id})">编辑</button>` : ''}
                    ${this.canDelete(letter) ? `<button class="btn btn-sm btn-danger" onclick="deleteLetter(${letter.id})">删除</button>` : ''}
                </td>
            </tr>
        `).join('');
    }

    renderPagination() {
        const paginationEl = document.getElementById('pagination');
        if (!paginationEl) return;

        const totalPages = Math.ceil(this.pagination.total / this.pagination.page_size);
        if (totalPages <= 1) {
            paginationEl.innerHTML = '';
            return;
        }

        let html = `<span class="pagination-info">共 ${this.pagination.total} 条</span>`;
        html += '<ul class="pagination-list">';
        
        // 上一页
        html += `
            <li class="pagination-item ${this.pagination.page === 1 ? 'disabled' : ''}">
                <a href="#" class="pagination-link" data-page="${this.pagination.page - 1}">上一页</a>
            </li>
        `;

        // 页码
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= this.pagination.page - 2 && i <= this.pagination.page + 2)) {
                html += `
                    <li class="pagination-item ${i === this.pagination.page ? 'active' : ''}">
                        <a href="#" class="pagination-link" data-page="${i}">${i}</a>
                    </li>
                `;
            } else if (i === this.pagination.page - 3 || i === this.pagination.page + 3) {
                html += '<li class="pagination-item"><span>...</span></li>';
            }
        }

        // 下一页
        html += `
            <li class="pagination-item ${this.pagination.page === totalPages ? 'disabled' : ''}">
                <a href="#" class="pagination-link" data-page="${this.pagination.page + 1}">下一页</a>
            </li>
        `;
        
        html += '</ul>';
        paginationEl.innerHTML = html;

        // 绑定分页事件
        paginationEl.querySelectorAll('.pagination-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = parseInt(link.dataset.page);
                if (page && page !== this.pagination.page) {
                    this.pagination.page = page;
                    this.loadLetters();
                }
            });
        });
    }

    canEdit(letter) {
        return letter.status === 'PREPROCESSING';
    }

    canDelete(letter) {
        return letter.status === 'PREPROCESSING';
    }

    showCreateModal() {
        // TODO: 实现创建信件的模态框
        this.showMessage('创建信件功能开发中...', 'info');
    }

    showMessage(message, type = 'info') {
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.textContent = message;
        document.body.appendChild(messageEl);
        setTimeout(() => messageEl.remove(), 3000);
    }
}

// 全局函数供表格调用
window.viewLetter = (id) => {
    console.log('查看信件:', id);
};

window.editLetter = (id) => {
    console.log('编辑信件:', id);
};

window.deleteLetter = (id) => {
    if (confirm('确定要删除这封信件吗？')) {
        console.log('删除信件:', id);
    }
};

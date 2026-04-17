import CategoriesAPI from '../../../api/categories.js';

// 分类管理页面
export default class CategoriesPage {
    constructor(container, user) {
        this.container = container;
        this.user = user;
        this.categories = [];
        this.init();
    }

    async init() {
        this.render();
        await this.loadCategories();
    }

    render() {
        this.container.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <div class="mb-16">
                        <button class="btn btn-primary" id="createBtn">+ 新建分类</button>
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>一级分类</th>
                                    <th>二级分类</th>
                                    <th>三级分类</th>
                                    <th>说明</th>
                                    <th>状态</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody id="categoriesTable">
                                <tr><td colspan="6" class="text-center">加载中...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('createBtn').addEventListener('click', () => {
            this.showCreateModal();
        });
    }

    async loadCategories() {
        try {
            const response = await CategoriesAPI.getList();
            if (response.code === 200) {
                this.categories = response.data || [];
                this.renderTable();
            }
        } catch (error) {
            console.error('加载分类失败:', error);
            document.getElementById('categoriesTable').innerHTML = 
                '<tr><td colspan="6" class="text-center">加载失败</td></tr>';
        }
    }

    renderTable() {
        const tbody = document.getElementById('categoriesTable');
        if (this.categories.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">暂无数据</td></tr>';
            return;
        }

        tbody.innerHTML = this.categories.map(cat => `
            <tr>
                <td>${cat.level1_name}</td>
                <td>${cat.level2_name}</td>
                <td>${cat.level3_name}</td>
                <td>${cat.description || '-'}</td>
                <td>
                    <span class="status-tag ${cat.is_active ? 'status-completed' : 'status-returned'}">
                        ${cat.is_active ? '启用' : '禁用'}
                    </span>
                </td>
                <td class="actions">
                    <button class="btn btn-sm btn-primary" onclick="editCategory(${cat.id})">编辑</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteCategory(${cat.id})">删除</button>
                </td>
            </tr>
        `).join('');
    }

    showCreateModal() {
        alert('创建分类功能开发中...');
    }
}

window.editCategory = (id) => {
    console.log('编辑分类:', id);
};

window.deleteCategory = (id) => {
    if (confirm('确定要删除这个分类吗？')) {
        console.log('删除分类:', id);
    }
};

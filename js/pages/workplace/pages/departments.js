import DepartmentsAPI from '../../../api/departments.js';

// 单位管理页面
export default class DepartmentsPage {
    constructor(container, user) {
        this.container = container;
        this.user = user;
        this.departments = [];
        this.init();
    }

    async init() {
        this.render();
        await this.loadDepartments();
    }

    render() {
        this.container.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <div class="mb-16">
                        <button class="btn btn-primary" id="createBtn">+ 新建单位</button>
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>单位编码</th>
                                    <th>单位名称</th>
                                    <th>层级</th>
                                    <th>路径</th>
                                    <th>是否智感中心</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody id="departmentsTable">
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

    async loadDepartments() {
        try {
            const response = await DepartmentsAPI.getList();
            if (response.code === 200) {
                this.departments = response.data || [];
                this.renderTable();
            }
        } catch (error) {
            console.error('加载单位失败:', error);
            document.getElementById('departmentsTable').innerHTML = 
                '<tr><td colspan="6" class="text-center">加载失败</td></tr>';
        }
    }

    renderTable() {
        const tbody = document.getElementById('departmentsTable');
        if (this.departments.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">暂无数据</td></tr>';
            return;
        }

        const levelText = { 1: '市局', 2: '分县局/支队', 3: '基层' };

        tbody.innerHTML = this.departments.map(dept => `
            <tr>
                <td>${dept.code}</td>
                <td>${dept.name}</td>
                <td>${levelText[dept.level] || dept.level}</td>
                <td>${dept.path}</td>
                <td>
                    <span class="status-tag ${dept.is_dispatch_center ? 'status-completed' : 'status-returned'}">
                        ${dept.is_dispatch_center ? '是' : '否'}
                    </span>
                </td>
                <td class="actions">
                    <button class="btn btn-sm btn-primary" onclick="editDepartment(${dept.id})">编辑</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteDepartment(${dept.id})">删除</button>
                </td>
            </tr>
        `).join('');
    }

    showCreateModal() {
        alert('创建单位功能开发中...');
    }
}

window.editDepartment = (id) => {
    console.log('编辑单位:', id);
};

window.deleteDepartment = (id) => {
    if (confirm('确定要删除这个单位吗？')) {
        console.log('删除单位:', id);
    }
};

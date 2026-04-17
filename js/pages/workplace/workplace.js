import AuthAPI from '../../api/auth.js';
import Storage from '../../utils/storage.js';
import FormatUtils from '../../utils/format.js';

// 工作台页面逻辑
class WorkplacePage {
    constructor() {
        this.sidebar = document.getElementById('sidebar');
        this.sidebarToggle = document.getElementById('sidebarToggle');
        this.contentWrapper = document.getElementById('contentWrapper');
        this.pageTitle = document.getElementById('pageTitle');
        this.userName = document.getElementById('userName');
        this.userDept = document.getElementById('userDept');
        this.logoutBtn = document.getElementById('logoutBtn');
        
        this.currentPage = 'home';
        this.user = null;
        
        this.init();
    }

    async init() {
        // 检查登录状态
        const token = Storage.getToken();
        if (!token) {
            window.location.href = './login.html';
            return;
        }

        // 加载用户信息
        await this.loadUserInfo();
        
        // 绑定事件
        this.bindEvents();
        
        // 加载默认页面
        this.loadPage('home');
    }

    async loadUserInfo() {
        try {
            const response = await AuthAPI.getCurrentUser();
            if (response.code === 200) {
                this.user = response.data;
                Storage.setUser(this.user);
                this.updateUserInfo();
            } else {
                this.handleAuthError();
            }
        } catch (error) {
            console.error('加载用户信息失败:', error);
            this.handleAuthError();
        }
    }

    updateUserInfo() {
        if (this.user) {
            this.userName.textContent = this.user.name || this.user.police_number;
            this.userDept.textContent = this.user.department?.name || '--';
        }
    }

    handleAuthError() {
        Storage.clear();
        window.location.href = './login.html';
    }

    bindEvents() {
        // 侧边栏切换
        this.sidebarToggle.addEventListener('click', () => {
            this.sidebar.classList.toggle('collapsed');
        });

        // 导航菜单点击
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                if (page) {
                    this.switchPage(page);
                }
            });
        });

        // 退出登录
        this.logoutBtn.addEventListener('click', () => this.handleLogout());
    }

    switchPage(page) {
        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        // 更新页面标题
        const titles = {
            home: '首页',
            dispatch: '下发工作台',
            handle: '处理工作台',
            review: '核查工作台',
            letters: '信件管理',
            categories: '分类管理',
            departments: '单位管理'
        };
        this.pageTitle.textContent = titles[page] || '工作台';

        // 加载页面内容
        this.loadPage(page);
        this.currentPage = page;
    }

    async loadPage(page) {
        try {
            // 动态导入页面模块
            const module = await import(`./pages/${page}.js`);
            const PageClass = module.default;
            
            // 清空内容区
            this.contentWrapper.innerHTML = '';
            
            // 初始化页面
            new PageClass(this.contentWrapper, this.user);
        } catch (error) {
            console.error(`加载页面 ${page} 失败:`, error);
            this.contentWrapper.innerHTML = `
                <div class="card">
                    <div class="card-body text-center">
                        <p>页面加载失败，请稍后重试</p>
                        <button class="btn btn-primary" onclick="location.reload()">刷新页面</button>
                    </div>
                </div>
            `;
        }
    }

    async handleLogout() {
        try {
            await AuthAPI.logout();
        } catch (error) {
            console.error('登出失败:', error);
        } finally {
            Storage.clear();
            window.location.href = './login.html';
        }
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    new WorkplacePage();
});

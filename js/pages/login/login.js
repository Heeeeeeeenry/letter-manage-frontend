import AuthAPI from '../../api/auth.js';
import Storage from '../../utils/storage.js';
import Validator from '../../utils/validator.js';

// 登录页面逻辑
class LoginPage {
    constructor() {
        this.form = document.getElementById('loginForm');
        this.policeNumberInput = document.getElementById('policeNumber');
        this.passwordInput = document.getElementById('password');
        this.loginBtn = document.getElementById('loginBtn');
        this.loginLoading = document.getElementById('loginLoading');
        this.btnText = this.loginBtn.querySelector('.btn-text');
        
        this.init();
    }

    init() {
        // 检查是否已登录
        if (Storage.getToken()) {
            window.location.href = './workplace.html';
            return;
        }

        this.bindEvents();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // 输入时清除错误
        this.policeNumberInput.addEventListener('input', () => this.clearError('policeNumber'));
        this.passwordInput.addEventListener('input', () => this.clearError('password'));
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const policeNumber = this.policeNumberInput.value.trim();
        const password = this.passwordInput.value;

        // 表单验证
        const validation = Validator.validate(
            { policeNumber, password },
            {
                policeNumber: [
                    { type: 'required', message: '请输入警号' },
                    { type: 'policeNumber', message: '警号格式不正确' }
                ],
                password: [
                    { type: 'required', message: '请输入密码' },
                    { type: 'length', min: 6, max: 20, message: '密码长度应在6-20位之间' }
                ]
            }
        );

        if (!validation.isValid) {
            this.showErrors(validation.errors);
            return;
        }

        this.setLoading(true);

        try {
            const response = await AuthAPI.login(policeNumber, password);
            
            if (response.code === 200) {
                // 保存登录信息
                Storage.setToken(response.data.token);
                Storage.setRefreshToken(response.data.refresh_token);
                Storage.setUser(response.data.user);
                
                this.showMessage('登录成功', 'success');
                
                // 跳转到工作台
                setTimeout(() => {
                    window.location.href = './workplace.html';
                }, 500);
            } else {
                this.showMessage(response.message || '登录失败', 'error');
            }
        } catch (error) {
            this.showMessage(error.message || '网络错误，请稍后重试', 'error');
        } finally {
            this.setLoading(false);
        }
    }

    showErrors(errors) {
        for (const field in errors) {
            const errorEl = document.getElementById(`${field}Error`);
            const inputEl = document.getElementById(field);
            if (errorEl) {
                errorEl.textContent = errors[field];
            }
            if (inputEl) {
                inputEl.classList.add('error');
            }
        }
    }

    clearError(field) {
        const errorEl = document.getElementById(`${field}Error`);
        const inputEl = document.getElementById(field);
        if (errorEl) {
            errorEl.textContent = '';
        }
        if (inputEl) {
            inputEl.classList.remove('error');
        }
    }

    setLoading(loading) {
        this.loginBtn.disabled = loading;
        this.btnText.textContent = loading ? '登录中...' : '登录';
        this.loginLoading.classList.toggle('hidden', !loading);
    }

    showMessage(message, type = 'info') {
        // 移除已有的消息
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // 创建新消息
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.textContent = message;
        document.body.appendChild(messageEl);

        // 3秒后自动移除
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    new LoginPage();
});

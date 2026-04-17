import AuthAPI from './auth.js';
import LettersAPI from './letters.js';
import DepartmentsAPI from './departments.js';
import CategoriesAPI from './categories.js';
import DashboardAPI from './dashboard.js';

// 导出所有 API
export {
    AuthAPI,
    LettersAPI,
    DepartmentsAPI,
    CategoriesAPI,
    DashboardAPI
};

// 默认导出
export default {
    auth: AuthAPI,
    letters: LettersAPI,
    departments: DepartmentsAPI,
    categories: CategoriesAPI,
    dashboard: DashboardAPI
};

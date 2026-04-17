// 表单验证工具类
const Validator = {
    // 验证手机号
    isPhone(phone) {
        return /^1[3-9]\d{9}$/.test(phone);
    },

    // 验证身份证号
    isIDCard(idCard) {
        return /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(idCard);
    },

    // 验证邮箱
    isEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    // 验证非空
    isRequired(value) {
        return value !== null && value !== undefined && String(value).trim() !== '';
    },

    // 验证长度
    isLength(value, min, max) {
        const len = String(value).length;
        return len >= min && len <= max;
    },

    // 验证警号
    isPoliceNumber(number) {
        return /^\d{6,10}$/.test(number);
    },

    // 表单验证
    validate(formData, rules) {
        const errors = {};
        
        for (const field in rules) {
            const value = formData[field];
            const fieldRules = rules[field];
            
            for (const rule of fieldRules) {
                const { type, message, ...params } = rule;
                let isValid = true;
                
                switch (type) {
                    case 'required':
                        isValid = this.isRequired(value);
                        break;
                    case 'phone':
                        isValid = !value || this.isPhone(value);
                        break;
                    case 'idcard':
                        isValid = !value || this.isIDCard(value);
                        break;
                    case 'email':
                        isValid = !value || this.isEmail(value);
                        break;
                    case 'length':
                        isValid = !value || this.isLength(value, params.min, params.max);
                        break;
                    case 'policeNumber':
                        isValid = !value || this.isPoliceNumber(value);
                        break;
                    case 'custom':
                        isValid = params.validator(value);
                        break;
                }
                
                if (!isValid) {
                    errors[field] = message;
                    break;
                }
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};

export default Validator;

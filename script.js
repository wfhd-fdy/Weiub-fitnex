
const App = {
    // 1. نقطة التشغيل الرئيسية
    init() {
        this.initPasswordToggle();
        this.initTrackingProtection();
    },

    // 2. كود الجافاسكريبت لميزة إظهار/إخفاء كلمة المرور
    initPasswordToggle() {
        const passwordInput = document.getElementById('passwordInput');
        const toggleBtn = document.getElementById('togglePassword');
        const eyeIcon = document.getElementById('eyeIcon');

        if (!passwordInput || !toggleBtn || !eyeIcon) return;

        toggleBtn.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';

            eyeIcon.classList.toggle('fi-rr-eye-crossed', !isPassword);
            eyeIcon.classList.toggle('fi-rr-eye', isPassword);
        });
    },

    // 3. كود الجافاسكريبت لميزة حماية التتبع وأيقونة (+)
    initTrackingProtection() {
        const addBtn = document.getElementById('addTrackingBtn');
        const addIcon = document.getElementById('addIcon');
        const card = document.getElementById('trackingCard');
        const statusText = document.getElementById('trackingStatus');

        if (!addBtn || !card) return;

        // استرجاع الحالة المحفوظة مسبقاً عند تحديث الصفحة
        let isProtected = localStorage.getItem('trackingProtection') === 'enabled';
        
        // تحديث الشكل فور فتح الصفحة إذا كانت الحماية مفعلة مسبقاً
        if (isProtected) {
            card.classList.add('active');
            statusText.textContent = 'مفعلة (تم حظر المتتبعات)';
            addIcon.classList.replace('fi-br-add', 'fi-br-check');
        }

        // التفاعل عند الضغط على زر (+)
        addBtn.addEventListener('click', () => {
            isProtected = !isProtected;

            if (isProtected) {
                card.classList.add('active');
                statusText.textContent = 'مفعلة (تم حظر المتتبعات)';
                addIcon.classList.replace('fi-br-add', 'fi-br-check');
                localStorage.setItem('trackingProtection', 'enabled');
            } else {
                card.classList.remove('active');
                statusText.textContent = 'غير مفعلة';
                addIcon.classList.replace('fi-br-check', 'fi-br-add');
                localStorage.setItem('trackingProtection', 'disabled');
            }
        });
    }
};

// تشغيل الجافاسكريبت بمجرد جاهزية الصفحة
document.addEventListener('DOMContentLoaded', () => App.init());

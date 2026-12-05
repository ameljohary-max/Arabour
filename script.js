// ========== إعدادات الموقع ==========
// سعر برنامج بناء بالجنيه المصري — عدّل الرقم هنا بس
const BENAA_PRICE_EGP = 4000;
// رقم الواتساب اللي بتوصله الحجوزات
const ACADEMY_WHATSAPP = '201070487205';
// نص رسالة الحجز
const TRIAL_MESSAGE = 'السلام عليكم، أرغب في حجز حصة تجريبية مجانية لطفلي في برنامج بناء.';

function formatEGP(value) {
    return Number(value).toLocaleString('en-US');
}

// عرض السعر في صفحة برنامج بناء
function renderBenaaPrice() {
    const el = document.getElementById('benaaPrice');
    if (el) el.textContent = formatEGP(BENAA_PRICE_EGP);
}

// روابط حجز الحصة التجريبية
function updateTrialLinks() {
    const text = encodeURIComponent(TRIAL_MESSAGE);
    document.querySelectorAll('.js-trial-link').forEach(function (el) {
        el.href = 'https://wa.me/' + ACADEMY_WHATSAPP + '?text=' + text;
    });
}

// تصغير الهيدر عند التمرير
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (!header) return;
    if (window.scrollY > 50) {
        header.classList.add('shrinked');
    } else {
        header.classList.remove('shrinked');
    }
});

document.addEventListener('DOMContentLoaded', function () {
    renderBenaaPrice();
    updateTrialLinks();
});

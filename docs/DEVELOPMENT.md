# دليل التطوير - سلطانة الفنون والديكورات الفاخرة

## نظرة عامة

هذا الدليل يشرح كيفية تطوير وإضافة ميزات جديدة لموقع سلطانة الفنون والديكورات الفاخرة. يغطي أفضل الممارسات، أدوات التطوير، وإرشادات الكود.

## متطلبات التطوير

### الأدوات المطلوبة
- **محرر النصوص**: VS Code, Sublime Text, أو Atom
- **متصفح ويب**: Chrome, Firefox, أو Edge مع أدوات المطور
- **Git**: لإدارة الإصدارات
- **خادم محلي**: Python, Node.js, أو Live Server

### المعرفة المطلوبة
- HTML5
- CSS3 (متغيرات CSS، Flexbox، Grid)
- JavaScript ES6+
- تصميم متجاوب
- دعم RTL للغة العربية

## إعداد بيئة التطوير

### 1. استنساخ المشروع
```bash
# استنساخ المستودع
git clone https://github.com/username/art-sultana-website.git
cd art-sultana-website

# تثبيت التبعيات (إذا وجدت)
npm install
```

### 2. تشغيل الخادم المحلي
```bash
# باستخدام Python
python -m http.server 8000

# باستخدام Node.js
npx live-server

# باستخدام PHP
php -S localhost:8000
```

### 3. فتح المشروع في المتصفح
```
http://localhost:8000
```

## هيكل الكود

### تنظيم HTML
```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <!-- Meta tags -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- Title -->
    <title>عنوان الصفحة - سلطانة الفنون والديكورات الفاخرة</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="../favicon.svg">
    
    <!-- Manifest -->
    <link rel="manifest" href="../site.webmanifest">
    
    <!-- Theme color -->
    <meta name="theme-color" content="#D4AF37">
    
    <!-- Stylesheets -->
    <link rel="stylesheet" href="../assets/css/styles.css">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <!-- Navigation -->
    </header>
    
    <!-- Main content -->
    <main class="main-content">
        <!-- Page content -->
    </main>
    
    <!-- Footer -->
    <footer class="footer">
        <!-- Footer content -->
    </footer>
    
    <!-- Scripts -->
    <script src="../assets/js/main.js"></script>
</body>
</html>
```

### تنظيم CSS
```css
/* ==========================================================================
   متغيرات CSS
   ========================================================================== */
:root {
    /* الألوان الرئيسية */
    --primary-gold: #D4AF37;
    --dark-gold: #B8860B;
    --light-gold: #F4E4BC;
    
    /* الألوان الثانوية */
    --dark: #1a1a1a;
    --white: #ffffff;
    --light-gray: #cccccc;
    
    /* الألوان الشفافة */
    --white-glass: rgba(255, 255, 255, 0.1);
    --gold-glass: rgba(212, 175, 55, 0.1);
    
    /* الظلال */
    --shadow-gold: rgba(212, 175, 55, 0.3);
}

/* ==========================================================================
   إعادة تعيين عامة
   ========================================================================== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* ==========================================================================
   العناصر الأساسية
   ========================================================================== */
body {
    font-family: 'Tajawal', sans-serif;
    background: linear-gradient(135deg, var(--dark) 0%, #2d2d2d 100%);
    color: var(--white);
    line-height: 1.6;
}

/* ==========================================================================
   المكونات
   ========================================================================== */
.premium-glass {
    background: var(--white-glass);
    backdrop-filter: blur(25px);
    border: 2px solid var(--primary-gold);
    border-radius: 25px;
    box-shadow: 0 8px 32px var(--shadow-gold);
}

.btn-primary {
    background: var(--primary-gold);
    color: var(--dark);
    padding: 0.8rem 1.5rem;
    border: none;
    border-radius: 15px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-primary:hover {
    background: var(--dark-gold);
    transform: translateY(-2px);
}

/* ==========================================================================
   التخطيط
   ========================================================================== */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

.grid {
    display: grid;
    gap: 2rem;
}

.grid-2 {
    grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
    grid-template-columns: repeat(3, 1fr);
}

/* ==========================================================================
   الاستجابة
   ========================================================================== */
@media (max-width: 768px) {
    .grid-2,
    .grid-3 {
        grid-template-columns: 1fr;
    }
    
    .container {
        padding: 0 1rem;
    }
}
```

### تنظيم JavaScript
```javascript
// ============================================================================
// الوظائف الرئيسية
// ============================================================================

/**
 * تهيئة الموقع
 */
function initializeSite() {
    setupEventListeners();
    loadUserSession();
    setupLanguage();
    setupCart();
}

/**
 * إعداد مستمعي الأحداث
 */
function setupEventListeners() {
    // مستمعي الأحداث للقوائم المنسدلة
    document.addEventListener('DOMContentLoaded', () => {
        setupDropdowns();
        setupForms();
        setupAnimations();
    });
    
    // مستمعي الأحداث للتمرير
    window.addEventListener('scroll', throttle(handleScroll, 16));
}

/**
 * إدارة القوائم المنسدلة
 */
function setupDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.toggle');
        const menu = dropdown.querySelector('.menu-panel');
        
        if (toggle && menu) {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                toggleDropdown(dropdown);
            });
        }
    });
}

/**
 * تبديل حالة القائمة المنسدلة
 */
function toggleDropdown(dropdown) {
    const isOpen = dropdown.classList.contains('open');
    
    // إغلاق جميع القوائم المنسدلة
    closeAllDropdowns();
    
    // فتح القائمة المنسدلة المحددة إذا لم تكن مفتوحة
    if (!isOpen) {
        dropdown.classList.add('open');
    }
}

/**
 * إغلاق جميع القوائم المنسدلة
 */
function closeAllDropdowns() {
    document.querySelectorAll('.dropdown.open').forEach(dropdown => {
        dropdown.classList.remove('open');
    });
}

// ============================================================================
// وظائف المساعدة
// ============================================================================

/**
 * تقييد معدل استدعاء الوظيفة
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

/**
 * تأخير تنفيذ الوظيفة
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================================================
// إدارة الجلسة
// ============================================================================

/**
 * تحميل جلسة المستخدم
 */
function loadUserSession() {
    const user = localStorage.getItem('user');
    if (user) {
        updateUIForLoggedInUser(JSON.parse(user));
    } else {
        updateUIForGuestUser();
    }
}

/**
 * تحديث واجهة المستخدم للمستخدم المسجل
 */
function updateUIForLoggedInUser(user) {
    const profileToggle = document.querySelector('#profileToggle');
    if (profileToggle) {
        profileToggle.textContent = user.name || 'الملف الشخصي';
    }
    
    // إخفاء أزرار تسجيل الدخول والتسجيل
    const authButtons = document.querySelectorAll('.auth-button');
    authButtons.forEach(btn => btn.style.display = 'none');
}

/**
 * تحديث واجهة المستخدم للزائر
 */
function updateUIForGuestUser() {
    const profileToggle = document.querySelector('#profileToggle');
    if (profileToggle) {
        profileToggle.textContent = 'تسجيل الدخول';
    }
    
    // إظهار أزرار تسجيل الدخول والتسجيل
    const authButtons = document.querySelectorAll('.auth-button');
    authButtons.forEach(btn => btn.style.display = 'inline-block');
}

// ============================================================================
// إدارة سلة التسوق
// ============================================================================

/**
 * إضافة منتج إلى سلة التسوق
 */
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const existingProduct = cart.find(item => item.id === product.id);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification('تم إضافة المنتج إلى السلة');
}

/**
 * تحديث واجهة سلة التسوق
 */
function updateCartUI() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.querySelector('.cart-total');
    
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
    
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `${total.toFixed(2)} ريال`;
    }
}

// ============================================================================
// إدارة اللغة
// ============================================================================

/**
 * تغيير اللغة
 */
function changeLanguage(lang) {
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // تحديث النصوص
    updateTexts(lang);
    
    // إغلاق قائمة اللغة
    closeAllDropdowns();
}

/**
 * تحديث النصوص حسب اللغة
 */
function updateTexts(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(key, lang);
        
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // تحديث السمات
    const attrElements = document.querySelectorAll('[data-i18n-attr]');
    attrElements.forEach(element => {
        const key = element.getAttribute('data-i18n-attr');
        const attr = element.getAttribute('data-i18n-attr-name') || 'placeholder';
        const translation = getTranslation(key, lang);
        
        if (translation) {
            element.setAttribute(attr, translation);
        }
    });
}

// ============================================================================
// تهيئة الموقع
// ============================================================================

// تشغيل التهيئة عند تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSite);
} else {
    initializeSite();
}
```

## إضافة صفحات جديدة

### 1. إنشاء ملف HTML
```bash
# إنشاء صفحة جديدة
touch pages/new-page.html
```

### 2. هيكل الصفحة
```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>عنوان الصفحة - سلطانة الفنون والديكورات الفاخرة</title>
    <link rel="icon" type="image/svg+xml" href="../favicon.svg">
    <link rel="manifest" href="../site.webmanifest">
    <meta name="theme-color" content="#D4AF37">
    <link rel="stylesheet" href="../assets/css/styles.css">
</head>
<body>
    <header class="header">
        <nav class="nav-container">
            <a href="../index.html" class="logo">سلطانة الفنون</a>
            <ul class="nav-links">
                <li><a href="../index.html">الرئيسية</a></li>
                <li><a href="new-page.html">الصفحة الجديدة</a></li>
                <li><a href="../auth/login.html">تسجيل دخول</a></li>
            </ul>
        </nav>
    </header>
    
    <main class="main-content">
        <h1 class="page-title">عنوان الصفحة</h1>
        <!-- محتوى الصفحة -->
    </main>
    
    <script src="../assets/js/main.js"></script>
</body>
</html>
```

### 3. تحديث الروابط
```xml
<!-- تحديث sitemap.xml -->
<url>
    <loc>https://example.com/pages/new-page.html</loc>
    <lastmod>2024-08-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
</url>
```

## إضافة ميزات جديدة

### 1. إنشاء ملف JavaScript
```bash
# إنشاء ملف JavaScript جديد
touch assets/js/new-feature.js
```

### 2. ربط الملف
```html
<!-- في الصفحة -->
<script src="../assets/js/new-feature.js"></script>
```

### 3. تحديث الوثائق
```markdown
# تحديث README.md
- إضافة وصف للميزة الجديدة
- تحديث قائمة الميزات

# تحديث CHANGELOG.md
## [1.1.0] - 2024-08-25
### تم إضافته
- ميزة جديدة: [وصف الميزة]
```

## اختبار الكود

### 1. اختبار HTML
```bash
# استخدام W3C Validator
curl -s "https://validator.w3.org/nu/?doc=http://localhost:8000/pages/index.html&out=json"
```

### 2. اختبار CSS
```bash
# استخدام CSS Validator
curl -s "https://jigsaw.w3.org/css-validator/validator?uri=http://localhost:8000/assets/css/styles.css&output=json"
```

### 3. اختبار JavaScript
```javascript
// استخدام console.log للتصحيح
console.log('اختبار الوظيفة:', functionName());

// استخدام try-catch للتعامل مع الأخطاء
try {
    // الكود المراد اختباره
} catch (error) {
    console.error('خطأ:', error);
}
```

### 4. اختبار المتصفحات
- Chrome DevTools
- Firefox Developer Tools
- Safari Web Inspector
- Edge DevTools

## تحسين الأداء

### 1. تحسين الصور
```html
<!-- استخدام loading="lazy" -->
<img src="image.jpg" alt="وصف الصورة" loading="lazy">

<!-- استخدام أحجام مختلفة -->
<img src="image-small.jpg" 
     srcset="image-small.jpg 300w, image-medium.jpg 600w, image-large.jpg 900w"
     sizes="(max-width: 600px) 300px, (max-width: 900px) 600px, 900px"
     alt="وصف الصورة">
```

### 2. تحسين CSS
```css
/* استخدام متغيرات CSS */
:root {
    --transition-speed: 0.3s;
}

.element {
    transition: all var(--transition-speed) ease;
}

/* استخدام will-change للعناصر المتحركة */
.animated-element {
    will-change: transform, opacity;
}
```

### 3. تحسين JavaScript
```javascript
// استخدام requestAnimationFrame للرسوم المتحركة
function animate() {
    // تحديث الرسوم المتحركة
    requestAnimationFrame(animate);
}

// استخدام Intersection Observer للتحميل الكسول
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

document.querySelectorAll('.lazy-element').forEach(el => {
    observer.observe(el);
});
```

## أفضل الممارسات

### 1. تسمية الملفات
- استخدم أسماء وصفية: `user-profile.html` بدلاً من `page1.html`
- استخدم أحرف صغيرة: `user-profile` بدلاً من `UserProfile`
- استخدم شرطات للفصل: `user-profile` بدلاً من `user_profile`

### 2. تنظيم الكود
- اتبع مبدأ المسؤولية الواحدة
- افصل المنطق عن العرض
- استخدم تعليقات واضحة
- اتبع تنسيق موحد

### 3. إدارة الأخطاء
```javascript
// التعامل مع الأخطاء
function safeFunction() {
    try {
        // الكود المراد تنفيذه
        return result;
    } catch (error) {
        console.error('خطأ في الوظيفة:', error);
        // التعامل مع الخطأ
        return fallbackValue;
    }
}

// التحقق من صحة البيانات
function validateData(data) {
    if (!data || typeof data !== 'object') {
        throw new Error('بيانات غير صالحة');
    }
    
    if (!data.name || !data.email) {
        throw new Error('البيانات المطلوبة مفقودة');
    }
    
    return true;
}
```

### 4. الأمان
```javascript
// تنظيف المدخلات
function sanitizeInput(input) {
    return input.replace(/[<>]/g, '');
}

// التحقق من صحة الروابط
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}
```

## إدارة الإصدارات

### 1. استخدام Git
```bash
# إضافة التغييرات
git add .

# إنشاء commit
git commit -m "إضافة ميزة جديدة: [وصف الميزة]"

# رفع التغييرات
git push origin main
```

### 2. تسمية الإصدارات
- **Major.Minor.Patch**: 1.0.0
- **Major**: تغييرات كبيرة غير متوافقة
- **Minor**: ميزات جديدة متوافقة
- **Patch**: إصلاحات أخطاء

### 3. إنشاء Tags
```bash
# إنشاء tag للإصدار
git tag -a v1.0.0 -m "الإصدار الأول"

# رفع Tags
git push origin --tags
```

## الخلاصة

تطوير موقع سلطانة الفنون والديكورات الفاخرة يتطلب:
1. فهم هيكل المشروع
2. اتباع أفضل الممارسات
3. اختبار الكود بشكل شامل
4. تحسين الأداء
5. إدارة الإصدارات

اتبع هذا الدليل وستحصل على كود عالي الجودة وسهل الصيانة!

---

*آخر تحديث: 25 أغسطس 2024*

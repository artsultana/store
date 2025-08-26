# دليل النشر - سلطانة الفنون والديكورات الفاخرة

## نظرة عامة

هذا الدليل يشرح كيفية نشر موقع سلطانة الفنون والديكورات الفاخرة على الخادم. الموقع مصمم ليعمل كموقع ثابت (Static Website) ويمكن نشره على أي خادم ويب.

## متطلبات النشر

### الخادم
- خادم ويب يدعم HTML/CSS/JavaScript
- دعم لملفات `.htaccess` (Apache) أو `.htaccess` (Nginx)
- مساحة تخزين كافية للملفات
- نطاق (Domain) أو عنوان IP

### المتصفحات المدعومة
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Opera 67+

## خطوات النشر

### 1. إعداد الملفات

#### تحضير الملفات للنشر
```bash
# تأكد من وجود جميع الملفات
ls -la

# تأكد من صحة الروابط
grep -r "href=" *.html
grep -r "src=" *.html
```

#### فحص الروابط
- تأكد من أن جميع الروابط نسبية أو مطلقة صحيحة
- تأكد من أن الروابط تشير للمجلدات الصحيحة
- اختبر الروابط محلياً قبل النشر

### 2. اختيار منصة النشر

#### الخيار الأول: خادم ويب تقليدي
- **Apache**: يدعم `.htaccess` بشكل كامل
- **Nginx**: يتطلب إعدادات إضافية
- **IIS**: يتطلب إعدادات خاصة

#### الخيار الثاني: خدمات النشر السحابية
- **Netlify**: نشر مجاني، دعم Git
- **Vercel**: نشر سريع، دعم Git
- **GitHub Pages**: نشر مجاني، دعم Git
- **Firebase Hosting**: خدمة Google، دعم Git

#### الخيار الثالث: خدمات CDN
- **Cloudflare Pages**: نشر مجاني، CDN عالمي
- **AWS S3 + CloudFront**: حل احترافي
- **Azure Static Web Apps**: خدمة Microsoft

### 3. النشر على خادم ويب تقليدي

#### رفع الملفات
```bash
# استخدام FTP/SFTP
ftp your-server.com
# أو
sftp username@your-server.com

# رفع الملفات
put index.html
put -r pages/
put -r assets/
put .htaccess
put robots.txt
put sitemap.xml
```

#### إعدادات الخادم
```apache
# .htaccess (Apache)
RewriteEngine On
ErrorDocument 404 /pages/404.html
ErrorDocument 500 /pages/500.html

# ضغط الملفات
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>

# التخزين المؤقت
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
</IfModule>
```

### 4. النشر على Netlify

#### إنشاء حساب
1. اذهب إلى [netlify.com](https://netlify.com)
2. سجل حساب جديد
3. اربط حساب GitHub/GitLab

#### رفع الملفات
1. اختر "New site from Git"
2. اختر المستودع
3. اضبط إعدادات البناء:
   - Build command: `echo "Static site"`
   - Publish directory: `.`

#### إعدادات مخصصة
```toml
# netlify.toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
```

### 5. النشر على GitHub Pages

#### إعداد المستودع
1. ارفع الكود إلى GitHub
2. اذهب إلى Settings > Pages
3. اختر Source: Deploy from a branch
4. اختر Branch: main, Folder: / (root)

#### إعدادات خاصة
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: .
```

### 6. إعدادات ما بعد النشر

#### تحديث الروابط
```bash
# تحديث robots.txt
Sitemap: https://yourdomain.com/sitemap.xml

# تحديث sitemap.xml
<loc>https://yourdomain.com/</loc>
<loc>https://yourdomain.com/pages/index.html</loc>
```

#### إعدادات SEO
```html
<!-- إضافة في <head> -->
<meta name="robots" content="index, follow">
<meta name="googlebot" content="index, follow">
<link rel="canonical" href="https://yourdomain.com/">
```

#### إعدادات الأمان
```apache
# .htaccess
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
```

### 7. اختبار النشر

#### فحص الموقع
1. افتح الموقع في المتصفح
2. اختبر جميع الروابط
3. اختبر على أجهزة مختلفة
4. اختبر سرعة التحميل

#### أدوات الاختبار
- **PageSpeed Insights**: [developers.google.com/speed/pagespeed/insights/](https://developers.google.com/speed/pagespeed/insights/)
- **GTmetrix**: [gtmetrix.com](https://gtmetrix.com)
- **WebPageTest**: [webpagetest.org](https://webpagetest.org)

### 8. المراقبة والصيانة

#### مراقبة الأداء
- استخدم Google Analytics
- راقب سرعة التحميل
- راقب معدل الارتداد
- راقب الأخطاء

#### الصيانة الدورية
- حدث الملفات بانتظام
- اختبر الروابط
- راقب الأمان
- احتفظ بنسخ احتياطية

## استكشاف الأخطاء

### مشاكل شائعة

#### الروابط لا تعمل
```bash
# تحقق من الروابط
grep -r "href=" *.html | grep -v "http"

# تحقق من المجلدات
ls -la pages/
ls -la assets/
```

#### ملفات CSS/JS لا تحمل
```bash
# تحقق من المسارات
grep -r "link.*css" *.html
grep -r "script.*js" *.html

# تحقق من وجود الملفات
ls -la assets/css/
ls -la assets/js/
```

#### أخطاء 404
```apache
# تأكد من إعدادات .htaccess
ErrorDocument 404 /pages/404.html

# تأكد من وجود صفحة 404
ls -la pages/404.html
```

### حلول سريعة

#### إعادة تعيين الصلاحيات
```bash
chmod 644 *.html
chmod 644 assets/css/*
chmod 644 assets/js/*
chmod 644 .htaccess
```

#### فحص الروابط
```bash
# استخدام wget لفحص الروابط
wget --spider -r -nd -nv https://yourdomain.com/
```

## النشر الآلي

### استخدام GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Auto Deploy
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to Server
      uses: appleboy/ssh-action@v0.1.4
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.KEY }}
        script: |
          cd /var/www/html
          git pull origin main
```

### استخدام Webhooks
```php
<?php
// webhook.php
$payload = file_get_contents('php://input');
$data = json_decode($payload, true);

if ($data['ref'] === 'refs/heads/main') {
    exec('cd /var/www/html && git pull origin main');
    echo "Deployed successfully";
}
?>
```

## الأمان

### حماية الملفات
```apache
# .htaccess
<FilesMatch "\.(htaccess|htpasswd|ini|log|sh|sql|conf)$">
    Order Allow,Deny
    Deny from all
</FilesMatch>
```

### HTTPS
```apache
# إعادة التوجيه إلى HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### رؤوس الأمان
```apache
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
```

## الخلاصة

نشر موقع سلطانة الفنون والديكورات الفاخرة عملية بسيطة تتطلب:
1. إعداد الملفات بشكل صحيح
2. اختيار منصة النشر المناسبة
3. رفع الملفات للخادم
4. اختبار الموقع
5. مراقبة الأداء

اتبع هذا الدليل خطوة بخطوة وستحصل على موقع يعمل بشكل مثالي!

---

*آخر تحديث: 25 أغسطس 2024*

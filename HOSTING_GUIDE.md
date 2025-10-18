# دليل رفع البوت على الاستضافة

## 🚀 خطوات التشغيل السريعة

### 1️⃣ تثبيت المكتبات
```bash
npm install
```

### 2️⃣ تسجيل الأوامر (مرة واحدة فقط)
```bash
npm run register
```

### 3️⃣ تشغيل البوت
```bash
npm start
```

---

## 🔧 حل مشكلة الاستضافة

إذا واجهتك مشاكل في التثبيت:

```bash
# حذف node_modules القديم
rm -rf node_modules package-lock.json

# مسح الكاش
npm cache clean --force

# إعادة التثبيت
npm install

# تسجيل الأوامر
npm run register

# تشغيل البوت
npm start
```

---

## ⚙️ إعدادات الاستضافة المطلوبة

### Pterodactyl / Panel Hosting:
- **Startup Command:** `npm install && npm run register && npm start`
- **Main File:** `index.js`
- **Node Version:** 18 أو أحدث

### Replit:
الملف `.replit` موجود ومعد مسبقاً، فقط اضغط **Run**

### VPS / Dedicated Server:
```bash
# تثبيت المكتبات
npm install

# تسجيل الأوامر
npm run register

# تشغيل البوت بشكل دائم (باستخدام PM2)
npm install -g pm2
pm2 start index.js --name discord-bot
pm2 save
pm2 startup
```

---

## 📝 ملاحظات مهمة

- ⚠️ **لا ترفع مجلد `node_modules`** - دائماً اتركه يتثبت تلقائياً
- ✅ تأكد من وجود ملف `.env` بالتوكن الصحيح
- ✅ قم بتشغيل `npm run register` **مرة واحدة فقط** عند أول تشغيل أو عند إضافة أوامر جديدة
- ✅ البوت يحتوي على خادم Keep-Alive على المنفذ 3000 للاستضافة 24/7

---

## 🌐 خادم Keep-Alive

البوت يعمل على المنفذ 3000، يمكنك زيارة:
```
http://localhost:3000
```
لمشاهدة حالة البوت ووقت التشغيل.

---

## 📋 قائمة الأوامر

البوت يحتوي على **34 أمر**:

### أوامر إدارية (مجانية):
- `/kick` - طرد عضو
- `/ban` - حظر عضو
- `/unban` - فك حظر عضو
- `/mute` - كتم عضو
- `/unmute` - فك كتم عضو
- `/clear` - مسح رسائل
- `/lock` - قفل قناة
- `/unlock` - فتح قناة
- `/slowmode` - وضع البطيء
- `/role` - إضافة/إزالة رتبة

### نظام المخالفات (مجاني):
- `/warn` - إضافة مخالفة
- `/warnings` - عرض مخالفات عضو
- `/removewarn` - حذف مخالفة
- `/clearwarns` - مسح جميع مخالفات عضو
- `/warnlist` - قائمة المخالفات

### نظام Premium:
- `/premium` - إضافة سيرفر للبريميوم (للمالك فقط)
- `/removepremium` - إزالة سيرفر من البريميوم
- `/premiumlist` - قائمة السيرفرات المميزة

### نظام Roblox (Premium):
- `/createstore` - إنشاء متجر
- `/closestore` - قفل متجر
- `/openstore` - فتح متجر
- `/deletestore` - حذف متجر
- `/storelist` - قائمة المتاجر
- `/storeinfo` - معلومات متجر
- `/setstoretime` - تعديل مدة متجر
- `/addproduct` - إضافة منتج
- `/removeproduct` - حذف منتج

### أوامر عامة:
- `/help` - قائمة المساعدة
- `/ping` - سرعة الاستجابة
- `/serverinfo` - معلومات السيرفر
- `/userinfo` - معلومات عضو
- `/avatar` - صورة رمزية
- `/say` - إرسال رسالة
- `/embed` - إنشاء Embed

---

## 🆘 حل المشاكل الشائعة

### المشكلة: الأوامر لا تظهر
**الحل:**
```bash
npm run register
```

### المشكلة: خطأ في better-sqlite3
**الحل:**
```bash
npm rebuild better-sqlite3
```

### المشكلة: البوت لا يتصل
**الحل:**
- تأكد من صحة التوكن في ملف `.env`
- تأكد من تفعيل جميع Intents في Developer Portal

---

> **تم التطوير بواسطة Manus AI** 🤖


#!/bin/bash

echo "🔧 بدء تنظيف وتثبيت البوت..."

# حذف node_modules القديم
echo "🗑️ حذف node_modules القديم..."
rm -rf node_modules

# حذف package-lock.json
echo "🗑️ حذف package-lock.json..."
rm -f package-lock.json

# مسح الكاش
echo "🧹 مسح npm cache..."
npm cache clean --force

# تثبيت المكتبات
echo "📦 تثبيت المكتبات..."
npm install

# التحقق من نجاح التثبيت
if [ $? -eq 0 ]; then
    echo "✅ تم التثبيت بنجاح!"
    echo "🚀 لتشغيل البوت، استخدم: npm start"
else
    echo "❌ حدث خطأ في التثبيت!"
    echo "جرب: npm install --legacy-peer-deps"
fi


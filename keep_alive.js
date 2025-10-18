const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Discord Bot - حالة البوت</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .container {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          text-align: center;
          max-width: 500px;
          width: 100%;
        }
        .status {
          width: 80px;
          height: 80px;
          background: #10b981;
          border-radius: 50%;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        .status::before {
          content: '✓';
          color: white;
          font-size: 40px;
          font-weight: bold;
        }
        h1 {
          color: #1f2937;
          margin-bottom: 10px;
          font-size: 28px;
        }
        p {
          color: #6b7280;
          margin-bottom: 20px;
          font-size: 16px;
        }
        .info {
          background: #f3f4f6;
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
        }
        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        .info-item:last-child {
          border-bottom: none;
        }
        .label {
          color: #6b7280;
          font-weight: 600;
        }
        .value {
          color: #1f2937;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="status"></div>
        <h1>🤖 البوت يعمل بنجاح!</h1>
        <p>البوت متصل ويعمل 24/7</p>
        <div class="info">
          <div class="info-item">
            <span class="label">الحالة</span>
            <span class="value" style="color: #10b981;">✅ متصل</span>
          </div>
          <div class="info-item">
            <span class="label">وقت التشغيل</span>
            <span class="value">${Math.floor(process.uptime() / 60)} دقيقة</span>
          </div>
          <div class="info-item">
            <span class="label">الإصدار</span>
            <span class="value">1.0.0</span>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/ping', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

function keepAlive() {
  app.listen(port, () => {
    console.log(`🌐 خادم Keep-Alive يعمل على المنفذ ${port}`);
  });
}

module.exports = keepAlive;


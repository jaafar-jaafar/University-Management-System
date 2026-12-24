// استيراد المكتبات المطلوبة
require('dotenv').config();
const express = require('express');
const cors = require('cors');

// إنشاء تطبيق Express
const app = express();

// قراءة رقم المنفذ (Port) من ملف .env أو استخدام 3000 كقيمة افتراضية
const PORT = process.env.PORT || 3000;

// Middleware - إعدادات وسيطة
app.use(cors());                    // السماح بالاتصال من المتصفح (Frontend)
app.use(express.json());            // قراءة البيانات بصيغة JSON

// ===== ROUTES =====
// Main Route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Education Management System API',
    status: 'Server is running successfully',
    version: '1.0.0'
  });
});

// Student routes
const studentRoutes = require('./routes/students');
app.use('/students', studentRoutes);

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📚 Education Management System API`);
  console.log(`📝 Student API available at http://localhost:${PORT}/students`);
});

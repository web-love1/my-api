const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// เส้นทางทดสอบว่าเซิร์ฟเวอร์ติดไหม
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Server API is running!' });
});

// ตัวอย่าง endpoint ที่ระบบมักเรียกใช้
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
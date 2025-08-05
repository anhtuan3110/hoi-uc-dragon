const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());

// Đường dẫn lưu file transaction_history.txt
const filePath = 'transaction_history.txt';

// API để lưu giao dịch nạp kim cương
app.post('/api/recharge', (req, res) => {
    const { username, amount, note, method, diamonds, date } = req.body;

    if (!username || !amount || !note || !diamonds || !date) {
        return res.status(400).json({ error: 'Thiếu thông tin!' });
    }

    const logEntry = `Tài khoản: ${username}, Số tiền: ${amount} VNĐ, Thời gian: ${date}, Kim cương: ${diamonds}\n`;
    fs.appendFile(filePath, logEntry, (err) => {
        if (err) {
            console.error('Lỗi ghi file:', err);
            return res.status(500).json({ error: 'Lỗi server!' });
        }
        res.json({ message: 'Giao dịch đã được lưu thành công!' });
    });
});

// API để lấy lịch sử giao dịch (cho admin)
app.get('/api/transactions', (req, res) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Lỗi đọc file!' });
        }
        res.json({ history: data });
    });
});

// Chạy server trên cổng 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy trên cổng ${PORT}`);
});
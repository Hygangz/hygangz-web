const { Telegraf } = require('telegraf');
const bot = new Telegraf('9252641207:AAF0ODW9GCXEnSecqdsO8KaMO6koBOw-HN0');
const ADMIN_CHAT_ID = '6491286043';

module.exports = async (req, res) => {
    // Cho phép nhận dữ liệu từ giao diện
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).send('Method Not Allowed');
    }
    
    const { orderId, amount, packageName, username } = req.body;

    const message = `📱 [HYGANGZ CLOUD] - CÓ ĐƠN NẠP MỚI CHỜ DUYỆT!\n` +
                    `------------------------------------------------\n` +
                    `▪️ Người nạp: ${username}\n` +
                    `▪️ Số tiền: ${amount.toLocaleString('vi-VN')} VND\n` +
                    `▪️ Đăng ký: ${packageName}\n` +
                    `▪️ NDCK đối chiếu MB: HYGANGZ_${orderId}\n\n` +
                    `👉 Đấng hãy check tiền trên app MB Bank cá nhân (STK 0947980353). Khi nhận đủ tiền, hãy vào trang quản trị web để cộng lượt tải hoặc xu thủ công cho học sinh này nhé!`;

    try {
        await bot.telegram.sendMessage(ADMIN_CHAT_ID, message);
        return res.status(200).json({ success: true });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

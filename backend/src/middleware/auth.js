// ============================================
// middleware/auth.js — JWT Verification
// ============================================
const jwt     = require('jsonwebtoken');
const prisma  = require('../config/db');

const protect = async (req, res, next) => {
  try {
    // 1. Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'กรุณาเข้าสู่ระบบก่อน' });
    }

    const token = authHeader.split(' ')[1];

    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Check user still exists in DB
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, username: true, plan: true },
    });

    if (!user) {
      return res.status(401).json({ message: 'ไม่พบผู้ใช้นี้ในระบบ' });
    }

    // 4. Attach user to request
    req.user = user;
    next();

  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Session หมดอายุ กรุณาเข้าสู่ระบบใหม่' });
    }
    return res.status(401).json({ message: 'Token ไม่ถูกต้อง' });
  }
};

module.exports = { protect };

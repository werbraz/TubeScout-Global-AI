// ============================================
// controllers/auth.controller.js
// ============================================
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const prisma  = require('../config/db');

// Helper: generate JWT token
const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// ---- POST /api/auth/register ----
const register = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;

    // Validate input
    if (!email || !username || !password) {
      return res.status(400).json({ message: 'กรุณากรอกข้อมูลให้ครบ' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' });
    }

    // Check duplicate email/username
    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      const field = existing.email === email ? 'อีเมลนี้' : 'ชื่อผู้ใช้นี้';
      return res.status(409).json({ message: `${field}ถูกใช้งานแล้ว` });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: { email, username, passwordHash },
      select: { id: true, email: true, username: true, plan: true, createdAt: true },
    });

    // Auto-create empty ApiKey record
    await prisma.userApiKey.create({ data: { userId: user.id } });

    const token = signToken(user.id);

    res.status(201).json({
      success: true,
      message: 'สมัครสมาชิกสำเร็จ!',
      token,
      user,
    });

  } catch (err) {
    next(err);
  }
};

// ---- POST /api/auth/login ----
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'กรุณากรอก Email และ Password' });
    }

    // Find user with passwordHash
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Email หรือ Password ไม่ถูกต้อง' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email หรือ Password ไม่ถูกต้อง' });
    }

    const token = signToken(user.id);
    const { passwordHash: _, ...safeUser } = user;

    res.json({
      success: true,
      message: 'เข้าสู่ระบบสำเร็จ!',
      token,
      user: safeUser,
    });

  } catch (err) {
    next(err);
  }
};

// ---- GET /api/auth/me ----
const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true, email: true, username: true, plan: true, createdAt: true,
        apiKey: { select: { youtubeApiKey: true, preferredModel: true } },
      },
    });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// ---- PUT /api/auth/api-keys ----
const updateApiKeys = async (req, res, next) => {
  try {
    const { youtubeApiKey, openRouterKey, preferredModel } = req.body;

    const updated = await prisma.userApiKey.upsert({
      where: { userId: req.user.id },
      update: { youtubeApiKey, openRouterKey, preferredModel },
      create: { userId: req.user.id, youtubeApiKey, openRouterKey, preferredModel },
    });

    res.json({ success: true, message: 'บันทึก API Key สำเร็จ', apiKey: updated });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe, updateApiKeys };

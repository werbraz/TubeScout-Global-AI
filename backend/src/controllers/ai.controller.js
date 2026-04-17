// ============================================
// controllers/ai.controller.js — OpenRouter Multi-AI
// ============================================
const prisma = require('../config/db');
const fetch  = require('node-fetch');

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

// Helper: get user's preferred model and OpenRouter key
const getAiConfig = async (userId) => {
  const record = await prisma.userApiKey.findUnique({
    where: { userId },
    select: { openRouterKey: true, preferredModel: true },
  });
  return {
    apiKey: record?.openRouterKey || process.env.OPENROUTER_API_KEY,
    model:  record?.preferredModel || 'google/gemini-2.5-flash',
  };
};

// ---- POST /api/ai/analyze ----
const analyzeVideos = async (req, res, next) => {
  try {
    const { videos, country, topicContext, modelOverride } = req.body;

    if (!videos?.length) return res.status(400).json({ message: 'ไม่มีข้อมูลวิดีโอให้วิเคราะห์' });

    const { apiKey, model } = await getAiConfig(req.user.id);
    const selectedModel = modelOverride || model;

    if (!apiKey) return res.status(400).json({ message: 'กรุณาเพิ่ม OpenRouter API Key ในการตั้งค่า' });

    const rawVideos = videos.map(v => ({
      videoId: v.id,
      title:   v.title,
      channel: v.channel,
      views:   v.views,
    }));

    const prompt = `นี่คือข้อมูลวิดีโอ YouTube ที่มียอดวิวสูง/เป็นกระแส สำหรับ ${topicContext} ในประเทศ ${country} ณ ปัจจุบัน:
${JSON.stringify(rawVideos, null, 2)}

ในฐานะผู้เชี่ยวชาญด้านการตลาดดิจิทัล โปรดวิเคราะห์ข้อมูลนี้และตอบกลับในรูปแบบ JSON เท่านั้น (ไม่มีข้อความอื่น) โดยประเมิน:
1. ภาพรวมการตลาด (summary) อธิบายกระแสของเนื้อหานี้
2. วิเคราะห์แต่ละวิดีโอ (insights) โดยใช้ videoId อ้างอิง

ตอบใน JSON format นี้เท่านั้น:
{
  "summary": "สรุปภาพรวมเนื้อหา ชี้เทรนด์และคำแนะนำสำหรับแบรนด์",
  "insights": [
    {
      "videoId": "...",
      "aiInsight": "วิเคราะห์จุดแข็งของคลิปนี้แบบสั้นๆ",
      "targetAudience": "กลุ่มเป้าหมาย (Niche/Audience)",
      "leadPotential": "โอกาสการลงสปอนเซอร์ (แบรนด์แนวไหนที่ควรเข้า)",
      "painPoints": [
        "Pain point หรือปัญหาของผู้ชมที่วิดีโอนี้ตอบโจทย์ (ข้อ 1)",
        "ข้อ 2 (ถ้ามี)"
      ]
    }
  ]
}`;

    const response = await fetch(OPENROUTER_URL, {
      method:  'POST',
      headers: {
        'Authorization':  `Bearer ${apiKey}`,
        'Content-Type':   'application/json',
        'HTTP-Referer':   'https://tubescout.app',
        'X-Title':        'TubeScout Global AI',
      },
      body: JSON.stringify({
        model:      selectedModel,
        messages:   [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || 'OpenRouter API Error');
    }

    const data      = await response.json();
    let content     = data.choices?.[0]?.message?.content || '{}';

    // Robust JSON extraction (in case AI adds conversational text before/after)
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (jsonMatch) {
      content = jsonMatch[1];
    }
    content = content.trim();

    let parsed = {};
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      console.error('Failed to parse AI JSON:', content);
      throw new Error('รูปแบบข้อมูลจาก AI ไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง');
    }

    res.json({
      success: true,
      model:   selectedModel,
      usage:   data.usage,
      ...parsed,
    });

  } catch (err) {
    next(err);
  }
};

// ---- GET /api/ai/models ----
const getAvailableModels = (req, res) => {
  const models = [
    { id: 'google/gemini-2.5-flash',         name: 'Gemini 2.5 Flash',    badge: '⚡ เร็ว',        free: true  },
    { id: 'google/gemini-2.5-pro',           name: 'Gemini 2.5 Pro',      badge: '🧬 ทรงพลัง',     free: false },
    { id: 'anthropic/claude-sonnet-4-5',     name: 'Claude Sonnet 4.5',   badge: '🧠 ฉลาด',        free: false },
    { id: 'anthropic/claude-haiku-3-5',      name: 'Claude Haiku 3.5',    badge: '💨 เบาเร็ว',     free: false },
    { id: 'openai/gpt-4o-mini',              name: 'GPT-4o Mini',         badge: '💰 ประหยัด',     free: false },
    { id: 'openai/gpt-4o',                   name: 'GPT-4o',              badge: '🏆 ดีที่สุด',    free: false },
    { id: 'meta-llama/llama-3.3-70b-instruct', name: 'Llama 3.3 70B',    badge: '🔓 Open Source', free: true  },
    { id: 'deepseek/deepseek-chat',          name: 'DeepSeek V3',         badge: '🚀 คุ้มค่า',     free: false },
    { id: 'mistralai/mistral-7b-instruct',   name: 'Mistral 7B',          badge: '🌍 เบา',         free: true  },
  ];
  res.json({ success: true, models });
};

module.exports = { analyzeVideos, getAvailableModels };

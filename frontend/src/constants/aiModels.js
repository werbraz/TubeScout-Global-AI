// ============================================
// constants/aiModels.js — OpenRouter Models
// ============================================
export const AI_MODELS = [
  {
    id:      'google/gemini-2.5-flash',
    name:    'Gemini 2.5 Flash',
    provider:'Google',
    badge:   '⚡ เร็ว',
    color:   '#4285F4',
    free:    true,
    desc:    'เร็วมาก ค่าใช้จ่ายต่ำ เหมาะสำหรับการวิเคราะห์ทั่วไป',
  },
  {
    id:      'google/gemini-2.5-pro',
    name:    'Gemini 2.5 Pro',
    provider:'Google',
    badge:   '🧬 ทรงพลัง',
    color:   '#34A853',
    free:    false,
    desc:    'ฉลาดที่สุดจาก Google เหมาะกับการวิเคราะห์เชิงลึก',
  },
  {
    id:      'anthropic/claude-sonnet-4-5',
    name:    'Claude Sonnet 4.5',
    provider:'Anthropic',
    badge:   '🧠 ฉลาด',
    color:   '#D97706',
    free:    false,
    desc:    'ดีที่สุดสำหรับการเขียนและวิเคราะห์เนื้อหา',
  },
  {
    id:      'anthropic/claude-haiku-3-5',
    name:    'Claude Haiku 3.5',
    provider:'Anthropic',
    badge:   '💨 เบาเร็ว',
    color:   '#92400E',
    free:    false,
    desc:    'เวอร์ชันเบาของ Claude เร็วและประหยัด',
  },
  {
    id:      'openai/gpt-4o-mini',
    name:    'GPT-4o Mini',
    provider:'OpenAI',
    badge:   '💰 ประหยัด',
    color:   '#10B981',
    free:    false,
    desc:    'ประหยัดค่าใช้จ่าย ยังคงความฉลาดสูง',
  },
  {
    id:      'openai/gpt-4o',
    name:    'GPT-4o',
    provider:'OpenAI',
    badge:   '🏆 ดีที่สุด',
    color:   '#059669',
    free:    false,
    desc:    'GPT รุ่นที่ดีที่สุดจาก OpenAI',
  },
  {
    id:      'meta-llama/llama-3.3-70b-instruct',
    name:    'Llama 3.3 70B',
    provider:'Meta',
    badge:   '🔓 Open Source',
    color:   '#6366F1',
    free:    true,
    desc:    'Open Source จาก Meta มี Free tier บน OpenRouter',
  },
  {
    id:      'deepseek/deepseek-chat',
    name:    'DeepSeek V3',
    provider:'DeepSeek',
    badge:   '🚀 คุ้มค่า',
    color:   '#EC4899',
    free:    false,
    desc:    'ราคาถูกมาก ประสิทธิภาพสูงจากทีมจีน',
  },
];

export const DEFAULT_MODEL = 'google/gemini-2.5-flash';

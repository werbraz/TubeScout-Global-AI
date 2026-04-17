// ============================================
// services/aiService.js
// ============================================
import { api } from './api';

export const aiService = {
  getModels: () => api('/ai/models'),

  analyze: (videos, country, topicContext, modelOverride) =>
    api('/ai/analyze', {
      method: 'POST',
      body: JSON.stringify({ videos, country, topicContext, modelOverride }),
    }),
};

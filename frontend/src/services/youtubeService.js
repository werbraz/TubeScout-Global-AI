// ============================================
// services/youtubeService.js
// ============================================
import { api } from './api';

export const youtubeService = {
  getTrending: (country, categoryId) => {
    const params = new URLSearchParams({ country });
    if (categoryId) params.append('categoryId', categoryId);
    return api(`/youtube/trending?${params}`);
  },

  search: (q, country) => {
    const params = new URLSearchParams({ q, country });
    return api(`/youtube/search?${params}`);
  },
};

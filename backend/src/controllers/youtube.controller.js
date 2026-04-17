// ============================================
// controllers/youtube.controller.js
// ============================================
const prisma = require('../config/db');
const fetch  = require('node-fetch');

const YT_BASE = 'https://www.googleapis.com/youtube/v3';

const formatViews = (views) => {
  if (!views) return 'N/A';
  const num = parseInt(views, 10);
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000)    return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

// Helper: get YouTube API key for the user (from DB or env fallback)
const getYtKey = async (userId) => {
  const userKey = await prisma.userApiKey.findUnique({
    where: { userId },
    select: { youtubeApiKey: true },
  });
  return userKey?.youtubeApiKey || process.env.YOUTUBE_API_KEY;
};

// Helper: format raw YouTube item
const formatVideo = (item, insight = {}) => {
  const thumbnails = item.snippet.thumbnails;
  return {
    id:           item.id,
    title:        item.snippet.title,
    channel:      item.snippet.channelTitle,
    channelId:    item.snippet.channelId,
    channelUrl:   `https://www.youtube.com/channel/${item.snippet.channelId}`,
    views:        formatViews(item.statistics?.viewCount),
    thumbnail:    thumbnails.maxres?.url || thumbnails.high?.url || thumbnails.medium?.url,
    url:          `https://www.youtube.com/watch?v=${item.id}`,
    publishedAt:  item.snippet.publishedAt,
    ...insight,
  };
};

// ---- GET /api/youtube/trending ----
const getTrending = async (req, res, next) => {
  try {
    const { country = 'TH', categoryId = '' } = req.query;
    const apiKey = await getYtKey(req.user.id);
    if (!apiKey) return res.status(400).json({ message: 'กรุณาเพิ่ม YouTube API Key ในการตั้งค่า' });

    let url = `${YT_BASE}/videos?part=snippet,statistics&chart=mostPopular&regionCode=${country}&maxResults=8&key=${apiKey}`;
    if (categoryId) url += `&videoCategoryId=${categoryId}`;

    const ytRes  = await fetch(url);
    const ytData = await ytRes.json();

    if (!ytRes.ok) throw new Error(ytData.error?.message || 'YouTube API Error');
    if (!ytData.items?.length) throw new Error('ไม่พบวิดีโอมาแรงในหมวดหมู่นี้');

    res.json({ success: true, videos: ytData.items.map(item => formatVideo(item)) });

  } catch (err) {
    next(err);
  }
};

// ---- GET /api/youtube/search ----
const searchVideos = async (req, res, next) => {
  try {
    const { q, country = 'TH' } = req.query;
    if (!q) return res.status(400).json({ message: 'กรุณาระบุคำค้นหา' });

    const apiKey = await getYtKey(req.user.id);
    if (!apiKey) return res.status(400).json({ message: 'กรุณาเพิ่ม YouTube API Key ในการตั้งค่า' });

    // Step 1: Search (Limit to last 6 months to ensure trend relevance)
    const date = new Date();
    date.setMonth(date.getMonth() - 6);
    const publishedAfter = date.toISOString();

    const searchUrl = `${YT_BASE}/search?part=snippet&q=${encodeURIComponent(q)}&type=video&order=viewCount&publishedAfter=${publishedAfter}&regionCode=${country}&maxResults=8&key=${apiKey}`;
    const searchRes  = await fetch(searchUrl);
    const searchData = await searchRes.json();

    if (!searchRes.ok) throw new Error(searchData.error?.message || 'YouTube Search API Error');
    if (!searchData.items?.length) throw new Error(`ไม่พบวิดีโอที่เกี่ยวกับ "${q}"`);

    // Step 2: Get stats
    const videoIds = searchData.items.map(i => i.id.videoId).join(',');
    const statsUrl = `${YT_BASE}/videos?part=snippet,statistics&id=${videoIds}&key=${apiKey}`;
    const statsRes  = await fetch(statsUrl);
    const statsData = await statsRes.json();

    res.json({ success: true, videos: statsData.items.map(item => formatVideo(item)) });

  } catch (err) {
    next(err);
  }
};

module.exports = { getTrending, searchVideos };

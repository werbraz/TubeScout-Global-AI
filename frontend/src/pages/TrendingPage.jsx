// ============================================
// pages/TrendingPage.jsx — Main Dashboard
// ============================================
import { useState, useEffect } from 'react';
import { youtubeService } from '../services/youtubeService';
import { aiService }      from '../services/aiService';
import { CATEGORIES }     from '../constants/categories';
import { COUNTRIES }      from '../constants/countries';
import { AI_MODELS }      from '../constants/aiModels';
import Header             from '../components/layout/Header';
import CategoryBar        from '../components/layout/CategoryBar';
import NicheBar           from '../components/layout/NicheBar';
import VideoCard          from '../components/cards/VideoCard';
import AiSummaryBox       from '../components/ui/AiSummaryBox';
import LoadingState       from '../components/ui/LoadingState';
import ErrorState         from '../components/ui/ErrorState';
import VideoActionModal   from '../components/modals/VideoActionModal';
import SettingsModal      from '../components/modals/SettingsModal';
import AiModelModal       from '../components/modals/AiModelModal';
import './TrendingPage.css';

export default function TrendingPage() {
  const [country,     setCountry]     = useState(COUNTRIES[0]);
  const [category,    setCategory]    = useState(CATEGORIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch,setActiveSearch]= useState('');

  const [videos,      setVideos]      = useState([]);
  const [aiData,      setAiData]      = useState(null);
  const [aiModel,     setAiModel]     = useState(AI_MODELS[0]);
  const [loadingYt,   setLoadingYt]   = useState(false);
  const [loadingAi,   setLoadingAi]   = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error,       setError]       = useState(null);

  const [selectedVideo,  setSelectedVideo]  = useState(null);
  const [showSettings,   setShowSettings]   = useState(false);
  const [showModelPicker,setShowModelPicker]= useState(false);

  const doFetch = async () => {
    setLoadingYt(true);
    setLoadingAi(false);
    setError(null);
    setVideos([]);
    setAiData(null);

    try {
      // 1. Fetch YouTube data
      setLoadingStep(activeSearch
        ? `กำลังค้นหา "${activeSearch}" ใน ${country.name}...`
        : `กำลังดึงเทรนด์ ${category.name} ใน ${country.name}...`
      );

      const ytRes = activeSearch
        ? await youtubeService.search(activeSearch, country.code)
        : await youtubeService.getTrending(country.code, category.ytId);

      setVideos(ytRes.videos);
      setLoadingYt(false);

      // 2. AI analysis
      setLoadingAi(true);
      setLoadingStep(`🤖 ${aiModel.name} กำลังวิเคราะห์โอกาสทางการตลาด...`);

      const topicContext = activeSearch
        ? `คำค้นหา: "${activeSearch}"`
        : `หมวดหมู่: "${category.name}"`;

      const aiRes = await aiService.analyze(ytRes.videos, country.name, topicContext, aiModel.id);
      setAiData(aiRes);

    } catch (err) {
      setError(err.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setLoadingYt(false);
      setLoadingAi(false);
    }
  };

  useEffect(() => { doFetch(); }, [category, activeSearch, country]);

  const handleSearch = (q, contextName) => {
    if (q.trim()) { 
      setActiveSearch(q.trim()); 
      setCategory(null);
      if(contextName) {
        // Just for visual context if it came from NicheBar
        setSearchQuery(contextName);
      } else {
        setSearchQuery(q.trim());
      }
    }
  };
  const clearSearch = () => { setActiveSearch(''); setSearchQuery(''); setCategory(CATEGORIES[0]); };
  const handleCategory = (cat) => { setCategory(cat); setActiveSearch(''); setSearchQuery(''); };

  const isLoading = loadingYt || loadingAi;

  return (
    <div className="trending-page">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
        onClearSearch={clearSearch}
        country={country}
        onCountryChange={setCountry}
        onOpenSettings={() => setShowSettings(true)}
        aiModel={aiModel}
        onOpenModelPicker={() => setShowModelPicker(true)}
      />

      <CategoryBar
        categories={CATEGORIES}
        active={category}
        onSelect={handleCategory}
        disabled={isLoading}
        activeSearch={activeSearch}
      />

      <NicheBar 
        activeQuery={activeSearch} 
        onSelectNiche={(q, name) => handleSearch(q, name)} 
        disabled={isLoading} 
      />

      <main className="main-content" style={{ paddingTop: 16 }}>

        {/* Context breadcrumb */}
        <div className="context-bar">
          <span className="context-item">{country.flag} {country.name}</span>
          <span className="context-sep">•</span>
          {activeSearch
            ? <span className="context-item">ค้นหา: <strong>"{activeSearch}"</strong></span>
            : <span className="context-item">หมวดหมู่: <strong>{category?.name}</strong></span>
          }
          <span className="context-sep">•</span>
          <span className="context-item context-ai">
            🤖 {aiModel.name}
            <button className="change-model-btn" onClick={() => setShowModelPicker(true)}>เปลี่ยน</button>
          </span>
        </div>

        {isLoading && <LoadingState step={loadingStep} />}

        {!isLoading && error && (
          <ErrorState message={error} onRetry={doFetch} />
        )}

        {!isLoading && !error && videos.length > 0 && (
          <div className="animate-fade-up">
            {aiData && (
              <AiSummaryBox
                summary={aiData.summary}
                model={aiModel}
                context={activeSearch ? `"${activeSearch}"` : category?.name}
              />
            )}

            <div className="video-grid">
              {videos.map((video, i) => {
                const insight = aiData?.insights?.find(ins => ins.videoId === video.id);
                return (
                  <VideoCard
                    key={video.id}
                    video={{ ...video, ...insight }}
                    rank={i + 1}
                    onClick={() => setSelectedVideo({ ...video, ...insight })}
                  />
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {selectedVideo   && <VideoActionModal video={selectedVideo}  onClose={() => setSelectedVideo(null)} />}
      {showSettings    && <SettingsModal onClose={() => setShowSettings(false)} />}
      {showModelPicker && (
        <AiModelModal
          current={aiModel}
          onSelect={(m) => { setAiModel(m); setShowModelPicker(false); }}
          onClose={() => setShowModelPicker(false)}
        />
      )}
    </div>
  );
}

// ============================================
// components/cards/VideoCard.jsx
// ============================================
import { Eye, Target, Briefcase, Sparkles, ExternalLink, AlertCircle } from 'lucide-react';
import './VideoCard.css';

export default function VideoCard({ video, rank, onClick }) {
  return (
    <div className="video-card glass-card group">
      {/* Thumbnail Area */}
      <div className="vc-thumb-container" onClick={onClick}>
        <img src={video.thumbnail} alt={video.title} className="vc-thumb" loading="lazy" />
        <div className="vc-thumb-overlay">
          <ExternalLink size={32} color="rgba(255,255,255,0.8)" />
        </div>
        <div className="vc-rank">อันดับ {rank}</div>
      </div>

      {/* Content Area */}
      <div className="vc-content">
        <h3 className="vc-title" onClick={onClick}>{video.title}</h3>

        <div className="vc-meta">
          <a href={video.channelUrl} target="_blank" rel="noopener noreferrer" className="vc-channel" onClick={e => e.stopPropagation()}>
            {video.channel}
          </a>
          <span className="vc-sep">•</span>
          <span className="vc-views badge badge-blue">
            <Eye size={10} /> {video.views}
          </span>
        </div>

        {video.aiInsight && (
          <div className="vc-ai-insight">
            <Sparkles size={12} className="vc-ai-icon" />
            <p>{video.aiInsight}</p>
          </div>
        )}

        <div className="vc-tags">
          <div className="vc-tag-item">
            <Target size={14} color="var(--accent-orange)" />
            <div>
              <p className="vc-tag-label">กลุ่มเป้าหมาย (Target)</p>
              <p className="vc-tag-val">{video.targetAudience || 'กำลังวิเคราะห์...'}</p>
            </div>
          </div>
          <div className="vc-tag-item">
            <Briefcase size={14} color="var(--accent-green)" />
            <div>
              <p className="vc-tag-label">โอกาสทางการตลาด (Lead)</p>
              <p className="vc-tag-val">{video.leadPotential || 'กำลังวิเคราะห์...'}</p>
            </div>
          </div>
        </div>

        {video.painPoints && video.painPoints.length > 0 && (
          <div className="vc-painpoints">
            <div className="vc-tag-item" style={{ marginBottom: 6 }}>
              <AlertCircle size={14} color="var(--accent-red)" />
              <p className="vc-tag-label" style={{ margin: 0, color: '#FF6B8A' }}>Pain Points / ปัญหาที่ผู้ชมเจอ</p>
            </div>
            <ul style={{ paddingLeft: 24, margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
              {video.painPoints.map((point, idx) => (
                <li key={idx} style={{ marginBottom: 4 }}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

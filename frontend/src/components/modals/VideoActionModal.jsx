// ============================================
// components/modals/VideoActionModal.jsx
// ============================================
import { X, Play, ExternalLink, UserSquare2, Eye, Sparkles } from 'lucide-react';

export default function VideoActionModal({ video, onClose }) {
  if (!video) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>ตัวเลือกการรับชม</h3>
          <button onClick={onClose} className="btn-close"><X size={18} /></button>
        </div>

        <div className="modal-body">
          <div className="va-header">
            <img src={video.thumbnail} alt="" className="va-thumb" />
            <div className="va-info">
              <h4>{video.title}</h4>
              <p className="va-channel">{video.channel}</p>
              <span className="badge badge-blue" style={{marginTop: 6}}><Eye size={10}/> {video.views}</span>
            </div>
          </div>

          {video.aiInsight && (
            <div className="va-insight">
              <Sparkles size={14} className="va-icon-spark" />
              <p>{video.aiInsight}</p>
            </div>
          )}

          <div className="va-actions">
            <a href={video.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{width:'100%'}}>
              <Play size={18} /> ดูวิดีโอบน YouTube
            </a>
            <a href={video.channelUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{width:'100%'}}>
              <UserSquare2 size={18} /> ไปที่หน้าช่องโปรไฟล์
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

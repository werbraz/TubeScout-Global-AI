// ============================================
// components/modals/SettingsModal.jsx
// ============================================
import { useState } from 'react';
import { X, Key, Save, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function SettingsModal({ onClose }) {
  const { user, updateApiKeys } = useAuth();
  const [form, setForm] = useState({
    youtubeApiKey: user?.apiKey?.youtubeApiKey || '',
    openRouterKey: user?.apiKey?.openRouterKey || '',
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      await updateApiKeys(form);
      setMsg({ type: 'success', text: 'บันทึกการตั้งค่าสำเร็จ' });
      setTimeout(onClose, 1500);
    } catch (err) {
      setMsg({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <Key className="icon-red" size={20} />
            <h3 style={{margin:0}}>ตั้งค่า API Keys</h3>
          </div>
          <button onClick={onClose} className="btn-close"><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div style={{background:'rgba(255,255,255,0.03)', padding:16, borderRadius:8, marginBottom:20, fontSize:13, color:'var(--text-secondary)'}}>
            <p style={{marginBottom:8}}><AlertTriangle size={14} style={{display:'inline',marginRight:4,color:'var(--accent-orange)'}}/> <strong>ความเป็นส่วนตัว:</strong> คีย์เหล่านี้จะถูกเข้ารหัสและเก็บไว้ดูเฉพาะบัญชีของคุณเท่านั้น</p>
          </div>

          <div style={{display:'flex', flexDirection:'column', gap:16, marginBottom:24}}>
            <div style={{display:'flex', flexDirection:'column', gap:6}}>
              <label style={{fontSize:13, fontWeight:500}}>YouTube Data API v3 Key</label>
              <input 
                type="password" className="input" placeholder="AIzaSy..." 
                value={form.youtubeApiKey} onChange={e => setForm({...form, youtubeApiKey: e.target.value})}
              />
              <span style={{fontSize:11, color:'var(--text-muted)'}}>สำหรับดึงข้อมูลเทรนด์และยอดวิว</span>
            </div>

            <div style={{display:'flex', flexDirection:'column', gap:6}}>
              <label style={{fontSize:13, fontWeight:500}}>OpenRouter API Key (AI)</label>
              <input 
                type="password" className="input" placeholder="sk-or-v1-..." 
                value={form.openRouterKey} onChange={e => setForm({...form, openRouterKey: e.target.value})}
              />
              <span style={{fontSize:11, color:'var(--text-muted)'}}>สำหรับใช้ AI วิเคราะห์เนื้อหา (รองรับ Gemini, Claude, GPT)</span>
            </div>
          </div>

          {msg.text && (
            <div style={{padding:12, borderRadius:8, marginBottom:16, fontSize:13, 
              background: msg.type === 'error' ? 'rgba(255,45,85,0.1)' : 'rgba(48,209,88,0.1)',
              color: msg.type === 'error' ? '#FF6B8A' : '#5EE07A',
              border: `1px solid ${msg.type === 'error' ? 'rgba(255,45,85,0.2)' : 'rgba(48,209,88,0.2)'}`
            }}>
              {msg.text}
            </div>
          )}

          <div style={{display:'flex', gap:12, justifyContent:'flex-end'}}>
            <button type="button" onClick={onClose} className="btn btn-secondary">ยกเลิก</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <Save size={16} /> {loading ? 'กำลังบันทึก...' : 'บันทึก'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

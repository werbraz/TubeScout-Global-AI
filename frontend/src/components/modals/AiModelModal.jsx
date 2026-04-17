// ============================================
// components/modals/AiModelModal.jsx
// ============================================
import { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { aiService } from '../../services/aiService';
import { AI_MODELS } from '../../constants/aiModels';

export default function AiModelModal({ current, onSelect, onClose }) {
  const { user, updateApiKeys } = useAuth();
  const [models, setModels] = useState(AI_MODELS); // Fallback to constant
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    aiService.getModels().then(res => {
      if (res.success && res.models) setModels(res.models);
    }).catch(console.error);
  }, []);

  const handleSetDefault = async (modelId) => {
    setLoading(true);
    await updateApiKeys({ preferredModel: modelId });
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={{maxWidth: 600}} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>เลือก AI Model</h3>
          <button onClick={onClose} className="btn-close"><X size={18} /></button>
        </div>

        <div className="modal-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          
          {!user?.apiKey?.openRouterKey && (
            <div style={{background:'rgba(255,159,10,0.1)',border:'1px solid rgba(255,159,10,0.2)',padding:12,borderRadius:8,marginBottom:16,display:'flex',gap:12,fontSize:13,color:'#FFB84D'}}>
              <AlertCircle size={32} />
              <p>คุณกำลังใช้ AI ผ่านโควต้ากลางของระบบ เพื่อใช้โมเดลระดับพรีเมียม (PRO) กรุณาไปที่ "ตั้งค่า API Keys" และใส่ OpenRouter Key ของคุณเอง</p>
            </div>
          )}

          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            {models.map(m => {
              const isSelected = m.id === current.id;
              const isDefault = m.id === user?.apiKey?.preferredModel;
              
              return (
                <div 
                  key={m.id} 
                  onClick={() => onSelect(m)}
                  style={{
                    display:'flex', alignItems:'center', gap:16, padding:16,
                    background: isSelected ? 'rgba(10,132,255,0.1)' : 'var(--bg-card)',
                    border: `1px solid ${isSelected ? 'var(--accent-blue)' : 'var(--border-bright)'}`,
                    borderRadius: 'var(--radius-md)', cursor:'pointer', transition:'all 0.2s'
                  }}
                >
                  <div style={{flex:1}}>
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
                      <span style={{fontSize:15,fontWeight:600}}>{m.name}</span>
                      <span className="badge" style={{background:m.color+'33',color:m.color,borderColor:m.color+'55'}}>{m.badge}</span>
                      {m.free && <span className="badge badge-green">FREE</span>}
                    </div>
                    {m.desc && <p style={{fontSize:12,color:'var(--text-secondary)'}}>{m.desc}</p>}
                  </div>

                  <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:8}}>
                    {isSelected && <CheckCircle2 size={24} color="var(--accent-blue)" />}
                    {!isDefault ? (
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleSetDefault(m.id); }}
                        className="btn-ghost" style={{fontSize:11,padding:'4px 8px'}}
                        disabled={loading}
                      >
                        ตั้งเป็นค่าเริ่มต้น
                      </button>
                    ) : (
                      <span style={{fontSize:11,color:'var(--text-muted)'}}>ค่าเริ่มต้น</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

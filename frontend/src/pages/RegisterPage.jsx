// ============================================
// pages/RegisterPage.jsx
// ============================================
import { useState } from 'react';
import { Play, Globe, Eye, EyeOff, User, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AuthPage.css';

export default function RegisterPage({ onSwitch }) {
  const { register } = useAuth();
  const [form,    setForm]    = useState({ email: '', username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [showPw,  setShowPw]  = useState(false);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
      return;
    }
    setLoading(true);
    try {
      await register(form.email, form.username, form.password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="auth-logo-icon">
            <Play size={20} fill="white" color="white" />
          </div>
          <div className="auth-logo-text">
            <h1>TubeScout</h1>
            <span><Globe size={10} style={{display:'inline',marginRight:3}}/>Global AI</span>
          </div>
        </div>

        <h2 className="auth-title">สร้างบัญชีใหม่</h2>
        <p className="auth-subtitle">เริ่มต้นวิเคราะห์เทรนด์ YouTube สำหรับธุรกิจของคุณ</p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="input" type="email" name="email" value={form.email}
              onChange={handleChange} placeholder="your@email.com" required/>
          </div>

          <div className="form-group">
            <label className="form-label">ชื่อผู้ใช้ (Username)</label>
            <input className="input" type="text" name="username" value={form.username}
              onChange={handleChange} placeholder="tubescout_user" required
              pattern="[a-zA-Z0-9_]+" title="ตัวอักษร, ตัวเลข, หรือ _ เท่านั้น"/>
          </div>

          <div className="form-group" style={{position:'relative'}}>
            <label className="form-label">Password (อย่างน้อย 6 ตัว)</label>
            <input
              className="input"
              type={showPw ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              style={{paddingRight:44}}
              required
            />
            <button type="button" onClick={() => setShowPw(p => !p)}
              style={{position:'absolute',right:12,top:34,background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)'}}>
              {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'กำลังสร้างบัญชี...' : 'สมัครสมาชิกฟรี'}
          </button>
        </form>

        <p className="auth-switch">
          มีบัญชีแล้ว? <a onClick={onSwitch}>เข้าสู่ระบบ</a>
        </p>
      </div>
    </div>
  );
}

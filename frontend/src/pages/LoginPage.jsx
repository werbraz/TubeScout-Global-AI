// ============================================
// pages/LoginPage.jsx
// ============================================
import { useState } from 'react';
import { Play, Globe, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AuthPage.css';

export default function LoginPage({ onSwitch }) {
  const { login } = useAuth();
  const [form,    setForm]    = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [showPw,  setShowPw]  = useState(false);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <Play size={20} fill="white" color="white" />
          </div>
          <div className="auth-logo-text">
            <h1>TubeScout</h1>
            <span><Globe size={10} style={{display:'inline',marginRight:3}}/>Global AI</span>
          </div>
        </div>

        <h2 className="auth-title">ยินดีต้อนรับกลับมา</h2>
        <p className="auth-subtitle">เข้าสู่ระบบเพื่อวิเคราะห์เทรนด์ YouTube ด้วย AI</p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="input"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group" style={{position:'relative'}}>
            <label className="form-label">Password</label>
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
            <button
              type="button"
              onClick={() => setShowPw(p => !p)}
              style={{position:'absolute',right:12,top:34,background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)'}}
            >
              {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>

        <p className="auth-switch">
          ยังไม่มีบัญชี? <a onClick={onSwitch}>สมัครสมาชิกฟรี</a>
        </p>
      </div>
    </div>
  );
}

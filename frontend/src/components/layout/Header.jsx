// ============================================
// components/layout/Header.jsx
// ============================================
import { useState } from 'react';
import { Search, Globe, X, User, Settings, LogOut, Code, Play } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { COUNTRIES } from '../../constants/countries';
import './Header.css';

export default function Header({
  searchQuery, setSearchQuery, onSearch, onClearSearch,
  country, onCountryChange,
  onOpenSettings, aiModel, onOpenModelPicker
}) {
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); onSearch(searchQuery); };

  return (
    <header className="app-header">
      <div className="header-inner">

        {/* Logo */}
        <div className="header-brand">
          <div className="brand-icon">
            <Play size={18} fill="white" />
          </div>
          <div className="brand-text">
            <h1>TubeScout</h1>
            <span><Globe size={10} style={{marginRight:2}}/> Global AI</span>
          </div>
        </div>

        {/* Center: Search & Country */}
        <div className="header-controls">
          <form className="search-form" onSubmit={handleSubmit}>
            <Search className="search-icon" size={16} />
            <input
              type="text"
              placeholder="ค้นหาเทรนด์ (เช่น 'รถยนต์ EV', 'iPhone 15')..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button type="button" onClick={onClearSearch} className="search-clear">
                <X size={14} />
              </button>
            )}
            <button type="submit" className="search-btn">ค้นหา</button>
          </form>

          <div className="country-selector">
            <span className="country-flag">{country.flag}</span>
            <select
              value={country.code}
              onChange={(e) => onCountryChange(COUNTRIES.find(c => c.code === e.target.value))}
              className="country-select"
            >
              {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {/* Right: User Menu */}
        <div className="header-actions">
          <button className="ai-badge-btn" onClick={onOpenModelPicker}>
            <span className="ai-icon">🤖</span>
            <span className="ai-name hide-mobile">{aiModel.name}</span>
          </button>

          <div className="user-menu-wrapper">
            <button className="user-avatar" onClick={() => setShowMenu(!showMenu)}>
              {user?.username?.[0]?.toUpperCase() || <User size={16} />}
            </button>

            {showMenu && (
              <div className="user-dropdown glass-card">
                <div className="dropdown-user-info">
                  <span className="dropdown-username">{user?.username}</span>
                  <span className="dropdown-plan badge badge-purple">{user?.plan}</span>
                </div>
                <hr className="dropdown-divider" />
                <button className="dropdown-item" onClick={() => { setShowMenu(false); onOpenSettings(); }}>
                  <Settings size={14} /> ตั้งค่า API Keys
                </button>
                <button className="dropdown-item text-red" onClick={logout}>
                  <LogOut size={14} /> ออกจากระบบ
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}

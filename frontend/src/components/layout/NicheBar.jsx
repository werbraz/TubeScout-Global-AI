// ============================================
// components/layout/NicheBar.jsx
// ============================================
import './CategoryBar.css'; 
import { NICHES } from '../../constants/niches';

export default function NicheBar({ activeQuery, onSelectNiche, disabled }) {
  return (
    <div className="category-bar" style={{ top: '113px', background: 'var(--bg-elevated)', borderTop: 'none', zIndex: 89 }}>
      <div className="category-scroll hide-scrollbar" style={{ padding: '8px 24px' }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', marginRight: 8, whiteSpace: 'nowrap' }}>
          🎯 ค้นหากลุ่มเป้าหมาย:
        </span>
        {NICHES.map((niche) => {
          const Icon = niche.icon;
          const isActive = activeQuery === niche.query;

          return (
            <button
              key={niche.id}
              onClick={() => onSelectNiche(niche.query, niche.name)}
              disabled={disabled}
              className={`category-btn ${isActive ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: 12, borderRadius: 8, background: isActive ? 'white' : 'transparent', borderColor: isActive ? 'white' : 'var(--border-bright)' }}
            >
              <Icon size={12} className="category-icon" style={isActive ? { color: niche.color } : { color: niche.color }} />
              <span style={{ color: isActive ? 'black' : 'var(--text-secondary)' }}>{niche.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

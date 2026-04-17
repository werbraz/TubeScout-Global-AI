// ============================================
// components/layout/CategoryBar.jsx
// ============================================
import './CategoryBar.css';

export default function CategoryBar({ categories, active, onSelect, disabled, activeSearch }) {
  return (
    <div className="category-bar">
      <div className="category-scroll hide-scrollbar">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = active?.id === cat.id && !activeSearch;

          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat)}
              disabled={disabled}
              className={`category-btn ${isActive ? 'active' : ''}`}
            >
              <Icon size={14} className="category-icon" style={isActive ? { color: cat.color } : {}} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================
// components/ui/AiSummaryBox.jsx
// ============================================
import { Sparkles, Briefcase, TrendingUp } from 'lucide-react';
import './AiSummaryBox.css';

export default function AiSummaryBox({ summary, model, context }) {
  if (!summary) return null;

  return (
    <div className="ai-summary glass-card">
      <div className="ai-bg-icon">
        <Briefcase size={200} opacity={0.03} />
      </div>

      <div className="ai-sum-content">
        <div className="ai-icon-wrap">
          <Sparkles size={24} color="var(--accent-blue)" />
        </div>

        <div className="ai-text">
          <h2 className="ai-title">
            <TrendingUp size={20} className="icon-title" /> 
            บทวิเคราะห์ตลาด <span>{context || 'ล่าสุด'}</span>
          </h2>
          <div className="ai-model-badge">วิเคราะห์โดย {model?.name}</div>
          <p className="ai-body">{summary}</p>
        </div>
      </div>
    </div>
  );
}

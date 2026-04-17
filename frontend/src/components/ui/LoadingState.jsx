// ============================================
// components/ui/LoadingState.jsx
// ============================================
import { Loader2 } from 'lucide-react';
import './LoadingError.css';

export default function LoadingState({ step }) {
  return (
    <div className="state-container animate-fade-in">
      <div className="loader-ring">
        <div className="loader-glow"></div>
        <div className="loader-box">
          <Loader2 size={40} className="spinner icon-red" />
        </div>
      </div>
      <p className="state-text">{step || 'กำลังประมวลผล...'}</p>
    </div>
  );
}

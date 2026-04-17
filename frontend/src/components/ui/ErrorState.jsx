// ============================================
// components/ui/ErrorState.jsx
// ============================================
import { AlertCircle } from 'lucide-react';
import './LoadingError.css';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state-container error-box animate-fade-in">
      <AlertCircle size={48} className="icon-red state-icon" />
      <h3 className="error-title">เกิดข้อผิดพลาด</h3>
      <p className="state-text">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-primary state-btn">
          ลองใหม่อีกครั้ง
        </button>
      )}
    </div>
  );
}

import { Sparkles, CheckCircle, XCircle } from 'lucide-react';
import './AIIndicator.css';

export default function AIIndicator({ isAI, indicators }) {
  if (indicators === undefined) return null;
  
  if (!isAI || indicators.length === 0) {
    return (
      <div className="ai-indicator real">
        <CheckCircle size={20} />
        <div className="ai-content">
          <h4>Cámara real</h4>
          <p>No se detectaron firma de IA en los metadatos</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="ai-indicator ai">
      <Sparkles size={20} />
      <div className="ai-content">
        <h4>Generada por IA</h4>
        <p>Detectado: {indicators.join(', ')}</p>
      </div>
    </div>
  );
}
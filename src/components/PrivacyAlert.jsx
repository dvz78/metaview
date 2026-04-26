import { AlertTriangle, Shield, X } from 'lucide-react';
import './PrivacyAlert.css';

export default function PrivacyAlert({ hasGPS, onDismiss }) {
  if (!hasGPS) return null;
  
  function handleOpenMaps() {
    window.open('https://www.google.com/maps', '_blank');
  }
  
  return (
    <div className="privacy-alert">
      <div className="alert-icon">
        <AlertTriangle size={20} />
      </div>
      <div className="alert-content">
        <h4>Ubicación detectada</h4>
        <p>Esta imagen contiene coordenadas GPS. Si compartes esta foto, revelarás tu ubicación exacta.</p>
      </div>
      <div className="alert-actions">
        <button className="btn-secondary" onClick={handleOpenMaps}>
          Ver en Maps
        </button>
        {onDismiss && (
          <button className="btn-close" onClick={onDismiss}>
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
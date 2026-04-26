import { Camera, Calendar, MapPin, Settings, Code, Image } from 'lucide-react';
import { formatExposureTime, formatFNumber, formatFocalLength } from '../lib/exifReader';

const categoryIcons = {
  camera: Camera,
  datetime: Calendar,
  gps: MapPin,
  settings: Settings,
  software: Code,
  image: Image
};

const categoryLabels = {
  camera: 'Cámara',
  datetime: 'Fecha y Hora',
  gps: 'Ubicación GPS',
  settings: 'Configuración',
  software: 'Software',
  image: 'Imagen'
};

function formatValue(key, value) {
  if (key === 'ExposureTime') return formatExposureTime(value);
  if (key === 'FNumber') return formatFNumber(value);
  if (key === 'FocalLength') return formatFocalLength(value);
  if (value instanceof Date) return value.toLocaleString('es-ES');
  return String(value);
}

function cleanKey(key) {
  return key.replace(/([A-Z])/g, ' $1').trim();
}

export default function MetadataPanel({ metadata, categories }) {
  if (!metadata || !categories) {
    return (
      <div className="metadata-panel empty">
        <p>Sube una imagen para ver sus metadatos</p>
      </div>
    );
  }

  return (
    <div className="metadata-panel">
      {Object.entries(categories).map(([category, fields]) => {
        const Icon = categoryIcons[category];
        const hasFields = Object.keys(fields).length > 0;
        
        if (!hasFields) return null;
        
        return (
          <div key={category} className="metadata-category">
            <div className="category-header">
              <Icon size={18} />
              <span>{categoryLabels[category]}</span>
            </div>
            <div className="category-fields">
              {Object.entries(fields).map(([key, value]) => (
                <div key={key} className="field">
                  <span className="field-key">{cleanKey(key)}</span>
                  <span className="field-value">{formatValue(key, value)}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
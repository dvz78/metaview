import { useState, useCallback } from 'react';
import { FileImage, Download, Trash2, Eye, EyeOff } from 'lucide-react';
import DropZone from './components/DropZone';
import MetadataPanel from './components/MetadataPanel';
import MapViewer from './components/MapViewer';
import PrivacyAlert from './components/PrivacyAlert';
import AIIndicator from './components/AIIndicator';
import { readImageMetadata, extractCategories, hasGPS, formatGPS, detectAI } from './lib/exifReader';
import './App.css';

export default function App() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [categories, setCategories] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showMap, setShowMap] = useState(true);
  const [privacyDismissed, setPrivacyDismissed] = useState(false);

  const handleImageSelect = useCallback(async (file) => {
    setLoading(true);
    setError(null);
    setShowMap(true);
    setPrivacyDismissed(false);

    try {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setImageFile(file);

      const meta = await readImageMetadata(file);
      setMetadata(meta);

      if (meta) {
        const cats = extractCategories(meta);
        setCategories(cats);
      } else {
        setCategories(null);
      }
    } catch (err) {
      setError('Error al leer la imagen');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleClear = useCallback(() => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview(null);
    setMetadata(null);
    setCategories(null);
    setError(null);
  }, [imagePreview]);

  const handleExport = useCallback(() => {
    if (!metadata) return;

    const data = JSON.stringify(metadata, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `metadata-${imageFile?.name || 'image'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [metadata, imageFile]);

  const gpsData = metadata ? formatGPS(
    metadata.GPSLatitude,
    metadata.GPSLatitudeRef,
    metadata.GPSLongitude,
    metadata.GPSLongitudeRef
  ) : null;

  const hasGPSData = metadata ? hasGPS(metadata) : false;
  const aiData = metadata ? detectAI(metadata) : null;

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <FileImage size={28} />
          <h1>MetaView</h1>
        </div>
        <p className="tagline">Analiza los metadatos de tus imágenes</p>
      </header>

      <main className="main">
        {!imageFile ? (
          <DropZone onImageSelect={handleImageSelect} />
        ) : (
          <div className="content">
            <div className="image-section">
              <div className="image-preview-container">
                <img src={imagePreview} alt="Preview" className="image-preview" />
                <div className="image-actions">
                  <button className="btn-icon" onClick={handleClear} title="Limpiar">
                    <Trash2 size={18} />
                  </button>
                  <button className="btn-icon" onClick={handleExport} title="Exportar JSON">
                    <Download size={18} />
                  </button>
                  {hasGPSData && (
                    <button
                      className={`btn-icon ${showMap ? 'active' : ''}`}
                      onClick={() => setShowMap(!showMap)}
                      title={showMap ? 'Ocultar mapa' : 'Mostrar mapa'}
                    >
                      {showMap ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  )}
                </div>
              </div>

              {hasGPSData && !privacyDismissed && showMap && (
                <PrivacyAlert
                  hasGPS={hasGPSData}
                  onDismiss={() => setPrivacyDismissed(true)}
                />
              )}

              {aiData && <AIIndicator isAI={aiData.isAI} indicators={aiData.indicators} />}
            </div>

            <div className="metadata-section">
              {loading ? (
                <div className="loading">Analizando imagen...</div>
              ) : error ? (
                <div className="error">{error}</div>
              ) : (
                <MetadataPanel metadata={metadata} categories={categories} />
              )}

              {hasGPSData && showMap && (
                <MapViewer lat={gpsData?.lat} lon={gpsData?.lon} />
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>MetaView - Tus imágenes nunca salen de tu navegador</p>
      </footer>
    </div>
  );
}
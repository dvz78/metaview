import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapPin, Loader } from 'lucide-react';
import { reverseGeocode } from '../lib/geoUtils';
import './MapViewer.css';

export default function MapViewer({ lat, lon }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!lat || !lon || !mapContainer.current) return;

    setLoading(true);
    setError(null);

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [lon, lat],
      zoom: 14
    });

    map.current.on('load', () => {
      marker.current = new maplibregl.Marker({ color: '#6366f1' })
        .setLngLat([lon, lat])
        .addTo(map.current);
      
      map.current.addControl(new maplibregl.NavigationControl(), 'top-right');
      setLoading(false);
    });

    map.current.on('error', () => {
      setError('Error al cargar el mapa');
      setLoading(false);
    });

    reverseGeocode(lat, lon).then(addr => {
      setAddress(addr);
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [lat, lon]);

  if (!lat || !lon) {
    return (
      <div className="map-viewer empty">
        <MapPin size={32} />
        <p>No hay coordenadas GPS disponibles</p>
      </div>
    );
  }

  return (
    <div className="map-viewer">
      {loading && (
        <div className="map-loading">
          <Loader className="spin" size={24} />
          <span>Cargando mapa...</span>
        </div>
      )}
      {error && (
        <div className="map-error">
          <p>{error}</p>
        </div>
      )}
      <div ref={mapContainer} className="map-container" />
      {address && (
        <div className="map-address">
          <MapPin size={14} />
          <span>{address}</span>
        </div>
      )}
    </div>
  );
}
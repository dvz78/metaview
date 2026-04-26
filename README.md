# MetaView - Analizador de Metadatos de Imágenes

<div align="center">

![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-8.0-purple)
![License](https://img.shields.io/badge/License-MIT-green)

**Analiza los metadatos ocultos de tus imágenes: ubicación GPS, configuración de cámara, detección de IA y más.**

</div>

---

## ✨ Características

| Feature | Descripción |
|---------|------------|
| 📷 **Lectura EXIF** | Extrae cámara, modelo, lente, serial |
| 📍 **Mapa GPS** | Ver ubicación exacta donde se tomó la foto |
| 🔒 **Alerta de Privacidad** | Avisa si la imagen contiene GPS |
| 🤖 **Detector de IA** | Identifica Midjourney, DALL-E, Stable Diffusion, Firefly |
| 📥 **Exportar** | Descarga metadatos en JSON |
| 🔒 **100% Local** | Tus imágenes nunca salen del navegador |

---

## 🚀 Instalación

### Requisitos

- Node.js 18+
- npm 9+

### Pasos

```bash
# 1. Clonar o entrar a la carpeta
cd metaview

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Luego abrir [http://localhost:5173](http://localhost:5173)

### Producción

```bash
npm run build
```

Los archivos compilados estarán en `dist/`

---

## 📖 Uso

1. **Arrastrar** una imagen al área designada o **clic** para seleccionar
2. **Ver** los metadatos organizados por categorías
3. **Explorar** el mapa si tiene GPS
4. **Revisar** alertas de privacidad y detección de IA
5. **Exportar** si necesitas guardar los datos

### Formatos soportados

- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- HEIC (.heic)
- TIFF (.tif)

---

## 🏗️ Arquitectura

```
src/
├── lib/
│   ├── exifReader.js    # Lectura de metadatos EXIF
│   │                 - readImageMetadata(): extrae todo
│   │                 - extractCategories(): organiza por tipo
│   │                 - hasGPS(): verifica ubicación
│   │                 - detectAI(): identifica generadores
│   │                 - formatGPS(), formatExposureTime()...
│   │
│   └── geoUtils.js     # Geocodificación
│                     - reverseGeocode(): coords → dirección
│                     - searchPlace(): búsqueda
│
├── components/
│   ├── DropZone.jsx      # Área de.upload
│   ├── MetadataPanel.jsx  # Panel de metadatos
│   ├── MapViewer.jsx     # Mapa interactivo
│   ├── PrivacyAlert.jsx  # Alerta de GPS
│   └── AIIndicator.jsx  # Detector IA
│
├── App.jsx              # Componente principal
├── App.css             # Estilos globales
└── main.jsx           # Entry point
```

### Tecnologías

| Paquete | Uso |
|---------|-----|
| [exifr](https://github.com/achuanya/exifr) | Lectura de metadatos (~1ms por archivo) |
| [maplibre-gl](https://maplibre.org/) | Mapas (OpenStreetMap) |
| [lucide-react](https://lucide.dev/) | Iconos |
| [Vite](https://vitejs.dev/) | Build tool |

---

## 🔧 Funciones de la API

### `exifReader.js`

```javascript
import { readImageMetadata, extractCategories, hasGPS, detectAI } from './lib/exifReader';

// Leer metadatos de un archivo
const metadata = await readImageMetadata(file);

// Organizar por categorías
const categories = extractCategories(metadata);

// ¿Tiene GPS?
const tieneGPS = hasGPS(metadata);

// ¿Es imagen AI?
const aiResult = detectAI(metadata);
// { isAI: true, indicators: ['Midjourney', 'DALL-E'] }
```

### `geoUtils.js`

```javascript
import { reverseGeocode, searchPlace } from './lib/geoUtils';

// Coordenadas → Dirección
const direccion = await reverseGeocode(40.7128, -74.0060);
// "New York, NY, United States"

// Búsqueda de lugar
const resultado = await searchPlace('Times Square');
// { lat: 40.758..., lon: -73.985..., display: "Times Square, New York..." }
```

---

## 🤖 Detector de IA

La app detecta automáticamente si la imagen fue generada por:

| Generador | Detectado por |
|-----------|--------------|
| Midjourney | Campo `Software` = "midjourney" |
| DALL-E / OpenAI | Campo `Software` = "dall-e" / "openai" |
| Stable Diffusion | Campo `Software` = "automatic1111", "comfyui" |
| Adobe Firefly | Campo `Software` = "firefly" |
| Google Imagen | Campo `Software` = "imagen" |
| Leonardo AI | Campo `Software` = "leonardo" |
| Y 40+ más... | Ver código completo |

> **Nota**: Muchos servicios stripping metadatos al subir (WhatsApp, Instagram). La detección funciona mejor con imágenes directas de cámara o generadores AI.

---

## 📊 Privacidad

- ✅ **Todo funciona en el navegador**
- ✅ **Las imágenes no se suben a ningún servidor**
- ✅ **No requiere backend**
- ⚠️ **Geocodificación usa Nominatim (OSM)** - Tu IP puede verse temporalmente

---

## 🌍 Estilo Visual

Tema oscuro con acentos morados:

- Fondo: `#0f0f0f`
- Primario: `#6366f1` (indigo)
- Acento: `#a855f7` (púrpura)
- Éxito: `#22c55e`
- Advertencia: `#eab308`

---

## 📝 Licencia

MIT - Libres de usar, modificar y distribuir.

---

## 🙏 Créditos

- [exifr](https://github.com/achuanya/exifr) - La librería EXIF más rápida
- [OpenStreetMap](https://www.openstreetmap.org/) - Mapas gratuitos
- [Nominatim](https://nominatim.org/) - Geocodificación open
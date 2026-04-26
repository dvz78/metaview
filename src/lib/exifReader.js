import exifr from 'exifr';

export async function readImageMetadata(file) {
  try {
    const metadata = await exifr.parse(file, {
      tiff: true,
      exif: true,
      gps: true,
      ifd1: true,
      interop: true,
      translateKeys: true,
      translateValues: true,
      reviveValues: true
    });
    
    return metadata;
  } catch (error) {
    console.error('Error reading metadata:', error);
    return null;
  }
}

export function extractCategories(metadata) {
  if (!metadata) return null;
  
  const categories = {
    camera: {},
    datetime: {},
    gps: {},
    settings: {},
    software: {},
    image: {}
  };
  
  const cameraFields = ['Make', 'Model', 'LensMake', 'LensModel', 'LensSerialNumber', 'BodySerialNumber', 'SerialNumber'];
  cameraFields.forEach(field => {
    if (metadata[field]) categories.camera[field] = metadata[field];
  });
  
  const dateFields = ['DateTimeOriginal', 'CreateDate', 'ModifyDate', 'DateTimeDigitized'];
  dateFields.forEach(field => {
    if (metadata[field]) categories.datetime[field] = metadata[field];
  });
  
  const gpsFields = ['GPSLatitude', 'GPSLongitude', 'GPSAltitude', 'GPSLatitudeRef', 'GPSLongitudeRef', 'GPSDateStamp', 'GPSTimeStamp'];
  gpsFields.forEach(field => {
    if (metadata[field]) categories.gps[field] = metadata[field];
  });
  
  const settingsFields = ['ISO', 'FNumber', 'ExposureTime', 'FocalLength', 'FocalLengthIn35mmFilm', 'WhiteBalance', 'Flash', 'MeteringMode', 'ExposureMode', 'ExposureProgram', 'SceneCaptureType'];
  settingsFields.forEach(field => {
    if (metadata[field]) categories.settings[field] = metadata[field];
  });
  
  const softwareFields = ['Software', 'ProcessingSoftware', 'CreatorTool', 'ImageDescription', 'XPAuthor', 'XPComment'];
  softwareFields.forEach(field => {
    if (metadata[field]) categories.software[field] = metadata[field];
  });
  
  const imageFields = ['ImageWidth', 'ImageHeight', 'PixelXDimension', 'PixelYDimension', 'Orientation', 'ColorSpace', 'Compression'];
  imageFields.forEach(field => {
    if (metadata[field]) categories.image[field] = metadata[field];
  });
  
  return categories;
}

export function hasGPS(metadata) {
  return metadata?.GPSLatitude && metadata?.GPSLongitude;
}

export function formatGPS(lat, latRef, lon, lonRef) {
  if (!lat || !lon) return null;
  
  const latitude = latRef === 'S' ? -lat : lat;
  const longitude = lonRef === 'W' ? -lon : lon;
  
  return {
    lat: latitude,
    lon: longitude,
    display: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
  };
}

export function detectAI(metadata) {
  const indicators = [];
  
  if (!metadata) return { isAI: false, indicators };
  
  const software = metadata.Software || metadata.ProcessingSoftware || metadata.CreatorTool || '';
  const softwareLower = software.toLowerCase();
  
  const aiPatterns = [
    { pattern: 'midjourney', name: 'Midjourney' },
    { pattern: 'dall-e', name: 'DALL-E' },
    { pattern: 'openai', name: 'OpenAI/DALL-E' },
    { pattern: 'stable diffusion', name: 'Stable Diffusion' },
    { pattern: 'firefly', name: 'Adobe Firefly' },
    { pattern: 'imagen', name: 'Google Imagen' },
    { pattern: 'novelai', name: 'NovelAI' },
    { pattern: 'leonardo', name: 'Leonardo AI' },
    { pattern: 'ideogram', name: 'Ideogram' },
    { pattern: 'flux', name: 'Flux' },
    { pattern: 'comfyui', name: 'ComfyUI' },
    { pattern: 'automatic', name: 'Automatic1111' },
    { pattern: 'invokeai', name: 'InvokeAI' },
    { pattern: 'dreamstudio', name: 'DreamStudio' },
    { pattern: 'playground', name: 'Playground AI' },
    { pattern: 'runway', name: 'Runway' }
  ];
  
  aiPatterns.forEach(({ pattern, name }) => {
    if (softwareLower.includes(pattern)) {
      indicators.push(name);
    }
  });
  
  return {
    isAI: indicators.length > 0,
    indicators: [...new Set(indicators)]
  };
}

export function formatExposureTime(exposureTime) {
  if (!exposureTime) return null;
  if (typeof exposureTime === 'number') {
    if (exposureTime >= 1) return `${exposureTime}s`;
    return `1/${Math.round(1/exposureTime)}s`;
  }
  return String(exposureTime);
}

export function formatFocalLength(focal) {
  if (!focal) return null;
  return `${focal}mm`;
}

export function formatFNumber(f) {
  if (!f) return null;
  return `f/${f}`;
}
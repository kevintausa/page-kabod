/**
 * Manifiesto central de imágenes del sitio.
 *
 * Todas las imágenes viven en `public/images/` (WebP, optimizadas).
 * Los archivos originales en `assets.zyrosite.com` devolvían 404:
 * el proyecto de Zyro fue borrado y no existen copias ni en Wayback.
 *
 * Para reemplazar una imagen basta con soltar el archivo nuevo en
 * `public/images/` con el mismo nombre — no hay que tocar el JSX.
 */
export const IMAGES = {
  /** Slider principal del home (4 slides, 16:9). */
  hero: [
    '/images/kabod-hero-1.webp',
    '/images/kabod-hero-2.webp',
    '/images/kabod-hero-3.webp',
    '/images/kabod-hero-4.webp',
  ],

  /** Tarjetas de servicios del home. */
  cards: {
    consultoria: '/images/kabod-card-consultoria.webp',
    transporte: '/images/kabod-card-transporte.webp',
    aduana: '/images/kabod-card-aduana.webp',
    seguros: '/images/kabod-card-seguros.webp',
    embalaje: '/images/kabod-card-embalaje.webp',
    almacenamiento: '/images/kabod-card-almacenamiento.webp',
  },

  /** Fotos de los tres medios de transporte (página de servicios). */
  transports: {
    aereo: '/images/kabod-servicio-aereo.webp',
    maritimo: '/images/kabod-servicio-maritimo.webp',
    terrestre: '/images/kabod-servicio-terrestre.webp',
  },

  /** Banner panorámico superior de la página de servicios. */
  bannerServicios: '/images/kabod-banner-servicios.webp',

  /** Imágenes de la página "Nosotros". */
  nosotros: {
    mision: '/images/kabod-nosotros-mision.webp',
    operaciones: '/images/kabod-nosotros-operaciones.webp',
  },
} as const;

/**
 * Logo oficial de Kabod (bombilla-globo con degradado magenta→violeta).
 * Archivos con transparencia real (PNG/WebP) en `public/brand/`.
 * La variante `-white` es la misma silueta en un solo color, para fondos oscuros.
 */
export const BRAND = {
  /** Lockup horizontal: icono + "KABOD LOGISTIC" (nav). */
  horizontal: '/brand/kabod-horizontal.webp',
  horizontalWhite: '/brand/kabod-horizontal-white.webp',
  /** Lockup horizontal con el lema "Tú tienes la idea; nosotros la logística" (footer). */
  horizontalTagline: '/brand/kabod-horizontal-tagline.webp',
  horizontalTaglineWhite: '/brand/kabod-horizontal-tagline-white.webp',
  /** Solo el icono (favicon, avatar, watermarks). */
  mark: '/brand/kabod-mark.webp',
} as const;

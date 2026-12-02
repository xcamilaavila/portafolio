// Convierte una ruta como "Rines/video.mp4" en la ruta correcta dentro del sitio publicado.
export const asset = (p) => import.meta.env.BASE_URL + p;

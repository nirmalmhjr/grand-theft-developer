import media from '../assets/hosted-media.json'

// Renditions of the hosted scroll-scrubbed videos, built with Cloudinary URL transformations (the source links
// stay in hosted-media.json): audio dropped (ac_none), a keyframe every 0.04 s (ki_0.04, one per frame at 24fps,
// so seeking on scroll is exact), width capped at 1280. Phones in portrait get a 9:16 crop that follows the
// subject (g_auto), and a poster that is the first frame of the same crop.
const insert = (src, transform) => src.replace('/video/upload/', `/video/upload/${transform}/`)

function rendition(src) {
  const base = 'ac_none,ki_0.04'
  return {
    landscape: insert(src, `${base}/c_limit,w_1280`),
    portrait: insert(src, `${base}/ar_9:16,c_fill,g_auto/c_limit,w_720`),
    poster: insert(src, `${base}/c_limit,w_1280/f_jpg,so_0`).replace('.mp4', '.jpg'),
    posterPortrait: insert(src, `${base}/ar_9:16,c_fill,g_auto/c_limit,w_720/f_jpg,so_0`).replace('.mp4', '.jpg'),
  }
}

export const SERVICES_VIDEO = rendition(media.services.video)
export const CITY_VIDEO = rendition(media.city.video)

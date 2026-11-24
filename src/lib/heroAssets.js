// Hero art for the intro: which file plays which layer, and preloading.
// Layer names come from the live intro's timeline (each has its own depth and delay); the files are ours.

const urls = import.meta.glob('../assets/site/hero/*/*.avif', { eager: true, query: '?url', import: 'default' })
export const heroUrl = (set, name) => urls[`../assets/site/hero/${set}/${name}.avif`]

// Aspect ratio at or below which the square art is used (the poster <picture> uses the same query).
export const SQUARE_ART_QUERY = '(max-aspect-ratio: 1)'
export const artSet = () => (window.matchMedia(SQUARE_ART_QUERY).matches ? 'mobile' : 'desktop')

// layer name -> file, by the piece's position in each artwork.
export const LAYER_FILES = {
  desktop: {
    heli: 'shard-01', 'j&l': 'shard-02', speedboat: 'shard-03', raul: 'shard-04', gal: 'shard-05',
    lambo: 'shard-06', gator: 'shard-07', boobie: 'shard-08', biker: 'shard-09', logoHole: 'shard-10',
    viLogo: 'logo-vi', gtaLogo: 'logo-gta',
  },
  mobile: {
    heli: 'shard-01', 'j&l': 'shard-02', biker: 'shard-03', gal: 'shard-04', raul: 'shard-05',
    logoHole: 'shard-06', gator: 'shard-07', lambo: 'shard-08', boobie: 'shard-09', speedboat: 'shard-10',
    viLogo: 'logo-vi', gtaLogo: 'logo-gta',
  },
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => (img.decode ? img.decode().catch(() => {}).then(() => resolve(img)) : resolve(img))
    img.onerror = () => reject(new Error(`Failed to load ${src}`))
    img.src = src
  })
}

const FONTS = ['400 16px Outfit', '500 16px Outfit', '700 16px Outfit', '900 16px "Barlow Condensed"']

let cache = null

// Resolves when the fonts and every hero image (intro layers, poster, logo) are loaded and decoded.
export function loadHeroAssets() {
  if (cache) return cache
  const set = artSet()
  const names = Object.keys(LAYER_FILES[set])
  cache = Promise.all([
    Promise.all(names.map((n) => loadImage(heroUrl(set, LAYER_FILES[set][n])))),
    loadImage(heroUrl(set, 'poster')),
    loadImage(heroUrl(set, 'poster-logo')),
    Promise.all(FONTS.map((f) => document.fonts.load(f))).then(() => document.fonts.ready),
  ]).then(([layerImgs]) => ({ set, images: Object.fromEntries(names.map((n, i) => [n, layerImgs[i]])) }))
  return cache
}

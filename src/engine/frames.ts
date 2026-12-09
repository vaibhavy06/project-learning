export let portraitImg: HTMLImageElement | null = null
export let portraitLoaded = false

/** Preloads Dhruvi's transparent portrait (desktop/mobile WebP with PNG fallback). */
export async function loadPortrait(onProgress: (p: number) => void): Promise<void> {
  const isMobile =
    typeof window !== 'undefined' &&
    (window.innerWidth < 820 || Boolean((navigator as { connection?: { saveData?: boolean } }).connection?.saveData))

  const primary = `/assets/dhruvi/${isMobile ? 'dhruvi-mobile.webp' : 'dhruvi-hero.webp'}?v=2`
  const fallback = '/assets/dhruvi/dhruvi-hero.png?v=2'

  onProgress(0.25)

  const tryLoad = (src: string) =>
    new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image()
      img.decoding = 'async'
      img.src = src
      const finish = () => {
        onProgress(1)
        resolve(img)
      }
      img.onload = () => {
        if (img.decode) {
          img.decode().then(finish, finish)
        } else {
          finish()
        }
      }
      img.onerror = () => resolve(null)
    })

  let img = await tryLoad(primary)
  if (!img) {
    img = await tryLoad(fallback)
  }
  portraitImg = img
  portraitLoaded = Boolean(img)
  onProgress(1)
}

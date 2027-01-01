import { ui } from './ui'
import { getClientLocale } from './locale'

function applyTranslations() {
  const locale = getClientLocale()
  document.documentElement.lang = locale
  const translations = ui[locale]

  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => {
    const key = el.dataset.t as keyof typeof ui.en
    const text = translations[key] ?? ui.en[key]
    if (text !== undefined) el.textContent = text
  })

  const docsLocale = locale === 'fr' ? 'en' : locale
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
    const url = new URL(anchor.href)
    if (
      /^\/(?:en|zh-CN|zh-TW)\/(?:discover|modules|cli|kubernetes|learn|terraform)\//.test(
        url.pathname,
      )
    ) {
      url.pathname = url.pathname.replace(/^\/[^/]+\//, `/${docsLocale}/`)
      anchor.href = url.href
    }
  })

  document
    .querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')
    .forEach((el) => {
      const content = el.getAttribute('content')
      if (!content) return
      const url = new URL(content, window.location.origin)
      if (url.pathname !== '/thumbnail.png' && url.pathname !== '/thumbnails/fr/thumbnail.png') return
      url.pathname = locale === 'fr' ? '/thumbnails/fr/thumbnail.png' : '/thumbnail.png'
      el.setAttribute('content', url.href)
    })
}

applyTranslations()
document.addEventListener('astro:after-swap', applyTranslations)
window.addEventListener('ferriskey:locale-change', applyTranslations)

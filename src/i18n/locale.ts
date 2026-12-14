import { ref, watch } from 'vue'

export type Locale = 'ko' | 'en'

/** A string available in every supported locale. */
export type L10n = Record<Locale, string>

const STORAGE_KEY = 'sseries-locale'

const detectLocale = (): Locale => {
  if (typeof window === 'undefined') return 'ko'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'ko' || saved === 'en') return saved
  return window.navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en'
}

export const locale = ref<Locale>(detectLocale())

export const setLocale = (next: Locale) => {
  locale.value = next
}

/** Pick the current locale's text. */
export const t = (text: L10n) => text[locale.value]

watch(
  locale,
  (value) => {
    if (typeof document === 'undefined') return
    document.documentElement.lang = value
    window.localStorage.setItem(STORAGE_KEY, value)
  },
  { immediate: true },
)

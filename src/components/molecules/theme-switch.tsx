'use client'

import { useTranslations } from 'next-intl'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

import { MoonToSunLoopIcon, SunToMoonLoopIcon } from '../atoms/icons'

type ThemeSwitchProps = React.HTMLAttributes<HTMLButtonElement>

const subscribe = () => () => {}

export function ThemeSwitch(props: ThemeSwitchProps) {
  const t = useTranslations('components.molecules.theme-switch')

  const { resolvedTheme, setTheme } = useTheme()

  const isMounted = useSyncExternalStore(subscribe, () => true, () => false)

  if (!isMounted) {
    return null
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      title={t('toggle-theme')}
      aria-label={t('toggle-theme')}
      aria-live="polite"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      {...props}
    >
      {isDark ? <SunToMoonLoopIcon className="size-8" /> : <MoonToSunLoopIcon className="size-8" />}
      <span className="sr-only">
        {isDark ? t('toggle-light') : t('toggle-dark')}
      </span>
    </button>
  )
}

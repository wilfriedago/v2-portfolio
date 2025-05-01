'use client'

import { useEffect, useState } from 'react'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'

import { MoonToSunLoopIcon, SunToMoonLoopIcon } from '../atoms/icons'

type ThemeSwitchProps = React.HTMLAttributes<HTMLButtonElement>

export function ThemeSwitch(props: ThemeSwitchProps) {
  const t = useTranslations('components.molecules.theme-switch')

  const { resolvedTheme, setTheme } = useTheme()

  const [isMounted, setIsMounted] = useState(false)
  // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
  useEffect(() => setIsMounted(true), [setIsMounted])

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

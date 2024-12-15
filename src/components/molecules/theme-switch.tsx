'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'

import { MoonToSunLoopIcon, SunToMoonLoopIcon } from '@/components/atoms/icons'
import { useHasMounted } from '@/hooks'

type ThemeSwitchProps = React.HTMLAttributes<HTMLButtonElement>

export const ThemeSwitch = (props: ThemeSwitchProps) => {
  const t = useTranslations('component.molecules.theme-switch')

  const hasMounted = useHasMounted()
  const { setTheme, theme } = useTheme()

  if (!hasMounted) {
    return null
  }

  const isDark = theme === 'dark'

  const handleThemeSwitch = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button type="button" title={t('toggle-theme')} aria-label={t('toggle-theme')} aria-live="polite" onClick={handleThemeSwitch} {...props}>
      {isDark ? <SunToMoonLoopIcon className="size-8" /> : <MoonToSunLoopIcon className="size-8" />}
      <span className="sr-only">
        {isDark ? t('toggle-light') : t('toggle-dark')}
      </span>
    </button>
  )
}

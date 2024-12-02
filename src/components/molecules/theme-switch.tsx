'use client'

import { useTheme } from 'next-themes'

import { MoonToSunLoopIcon, SunToMoonLoopIcon } from '@/components/atoms/icons'
import { useHasMounted } from '@/hooks'

type ThemeSwitchProps = React.HTMLAttributes<HTMLButtonElement>

export const ThemeSwitch = (props: ThemeSwitchProps) => {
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
    <button type="button" aria-label="Toggle theme" aria-live="polite" title="Switch theme" onClick={handleThemeSwitch} {...props}>
      {isDark ? <SunToMoonLoopIcon className="size-8" /> : <MoonToSunLoopIcon className="size-8" />}
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}

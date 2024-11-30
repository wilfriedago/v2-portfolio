import { Logo, ThemeSwitch } from '@/components/molecules'
import { Navbar } from '@/components/molecules/navbar'
import { HEADER_LINKS } from '@/constants'
import { cx } from '@/utils/cx'

type HeaderProps = React.HTMLAttributes<HTMLDivElement>

export const Header = ({ className, ...props }: HeaderProps) => {
  return (
    <header id="header" className={cx('pointer-events-none relative z-50 flex flex-none flex-col', className)} {...props}>
      <div className="top-0 z-10 h-16 pt-6">
        <div className="top-6 w-full sm:px-8">
          <div className="mx-auto w-full max-w-screen-xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-6xl">
                <nav className="relative flex gap-4">
                  <div className="flex flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-2 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <Logo />
                    </div>
                  </div>

                  <div className="flex flex-1">
                    <div className="pointer-events-auto hidden justify-end md:flex md:justify-center">
                      <Navbar items={HEADER_LINKS} />
                    </div>
                  </div>

                  <div className="flex justify-end md:flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-2 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <ThemeSwitch className="rounded-full" />
                    </div>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

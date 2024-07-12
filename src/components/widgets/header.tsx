"use client";

import { usePathname } from "next/navigation";

import { Image, Link } from "@/components/core";
import { PAGES } from "@/shared/constants";
import { cx } from "@/utils/cx";

import { ThemeSwitch } from "./theme-switch";

const headerNavLinks = [
  {
    title: "About",
    href: PAGES.ABOUT
  },
  {
    title: "Blog",
    href: PAGES.BLOG
  },
  {
    title: "Projects",
    href: PAGES.PROJECTS
  },
  {
    title: "Contact",
    href: PAGES.CONTACT
  },
  {
    title: "Uses",
    href: PAGES.USES
  }
];

type NavItemProps = React.ComponentProps<"li"> & {
  href: string;
};

const DesktopNavItem: React.FC<NavItemProps> = ({ href, children, ...props }) => {
  const isActive = usePathname() === href;

  return (
    <li {...props}>
      <Link
        title={`Navigate to ${children?.toString()} page`}
        href={href}
        className={cx(
          "relative block px-3 py-2",
          isActive ? "text-emerald-500 dark:text-emerald-400" : "hocus:text-emerald-500 dark:hocus:text-emerald-400"
        )}>
        {children}
        {isActive && (
          <span className="absolute inset-x-1 -bottom-px h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/40 to-emerald-500/0 dark:from-emerald-400/0 dark:via-emerald-400/40 dark:to-emerald-400/0" />
        )}
      </Link>
    </li>
  );
};

export const Header: React.FC = () => {
  return (
    <header id="header" className="pointer-events-none relative z-50 flex flex-none flex-col">
      <div className="py-2 text-center font-mono">🚧 Please excuse my dust. This site is under construction 🚧</div>
      <div className="top-0 z-10 h-16 pt-6">
        <div className="top-6 w-full sm:px-8">
          <div className="mx-auto w-full max-w-7xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-5xl">
                <div className="relative flex gap-4">
                  <div className="flex flex-1">
                    <div className="pointer-events-auto size-10 rounded-full bg-white/90 p-0.5 shadow-lg shadow-zinc-800/5 ring-2 ring-zinc-900/5 backdrop-blur hocus:ring-emerald-500/20 dark:bg-zinc-800/90 dark:ring-white/10 dark:hocus:ring-emerald-500/40">
                      <Link title="Navigate to Home page" href={PAGES.HOME}>
                        <Image src="https://github.com/wilfriedago.png" alt="@wilfriedago" width={38} height={38} />
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-1 justify-end md:justify-center">
                    <nav className="pointer-events-auto hidden md:block">
                      <ul className="flex rounded-full bg-white/20 px-3 text-sm font-medium text-zinc-800 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5  backdrop-blur-sm dark:bg-zinc-800/40 dark:text-zinc-200 dark:ring-white/10 dark:backdrop-blur lg:left-72 xl:left-80">
                        {headerNavLinks.map((link) => (
                          <DesktopNavItem key={link.href} href={link.href}>
                            {link.title}
                          </DesktopNavItem>
                        ))}
                      </ul>
                    </nav>
                  </div>

                  <div className="flex justify-end md:flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-2 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <ThemeSwitch />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

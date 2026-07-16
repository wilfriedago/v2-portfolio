'use client'

import { Command } from 'cmdk'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

export function CommandMenu() {
  const t = useTranslations('components.molecules.command-menu')

  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const handleValueChange = (value: string) => {
    setQuery(value)
  }

  // FIXME: This Dialog is rerendering on every keystroke, which is not ideal. Need to find a way to optimize this.
  return (
    <Command.Dialog open={open} onOpenChange={setOpen} className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden backdrop-blur-sm">
      <div className="relative w-[500px] rounded-lg bg-white ring-1 ring-zinc-300 dark:bg-zinc-900 dark:ring-zinc-700">
        <Command.Input id="search" value={query} placeholder={t('input-placeholder')} onValueChange={handleValueChange} className="w-full border-none bg-transparent p-4 text-sm text-zinc-800 outline-none placeholder:text-zinc-500 focus:ring-0 focus:outline-none dark:text-zinc-200 dark:placeholder:text-zinc-500" />

        <hr className="my-0" />

        <Command.List className="p-4 focus:ring-0 focus:outline-none">
          <Command.Group heading="Letters" className="flex flex-col text-xs font-medium text-zinc-500 select-none dark:text-zinc-500">
            <Command.Item className="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm transition-all duration-150 ease-in-out select-none hocus:bg-emerald-500/10 hocus:text-emerald-500 dark:hocus:bg-emerald-400/10 dark:hocus:text-emerald-400">
              a
            </Command.Item>
          </Command.Group>

          <Command.Item>
            Apple
          </Command.Item>
          <Command.Item>
            Banana
          </Command.Item>

          <Command.Empty className="flex h-16 items-center justify-center text-sm whitespace-pre-wrap text-zinc-800 dark:text-zinc-400">
            {t('no-actions')}
          </Command.Empty>
        </Command.List>

        <hr className="my-0" />

        <footer className="flex w-full items-center p-4">
          <span className="flex items-center gap-2 text-sm text-zinc-800 dark:text-zinc-400">
            {t.rich('shortcut-close', {
              kbd: (children) => (
                <kbd className="center h-5 w-7 rounded-sm bg-zinc-600/80 px-1 text-xs text-zinc-200">
                  {children}
                </kbd>
              )
            })}
          </span>
        </footer>
      </div>
    </Command.Dialog>
  )
}

import { cx } from '~/utils/cx'

import { Button, Input } from '../atoms'
import { EnvelopeIcon } from '../atoms/icons'

type NewsletterProps = React.HTMLAttributes<HTMLFormElement> & {
  title?: string
  description?: string
  submitText?: string
}

const defaultProps: NewsletterProps = {
  description: 'Get notified when I publish something new, or when I have something important to share.',
  submitText: 'Subscribe',
  title: 'Sign up for my newsletter'
}

export function Newsletter({ className, description, submitText, title, ...props }: NewsletterProps) {
  // TODO: Add form submission logic

  return (
    <form aria-label={defaultProps.title} className={cx('max-w-md rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800/50 dark:bg-zinc-800/10', className)} {...props}>
      <h2 className="mb-6 flex items-center text-lg">
        <EnvelopeIcon className="size-6 flex-none fill-zinc-500" />
        <span className="ml-3">
          {title ?? defaultProps.title}
        </span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {description ?? defaultProps.description}
      </p>

      <div className="mt-6 flex">
        <Input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          aria-label="Fill in your email address"
          placeholder="Your email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(--spacing(2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 sm:text-sm dark:border-zinc-700 dark:bg-zinc-700/15 dark:text-zinc-200 dark:placeholder:text-zinc-500 hocus:border-emerald-500 hocus:ring-4 hocus:ring-emerald-500/10 hocus:outline-none dark:hocus:border-emerald-400 dark:hocus:ring-emerald-400/10"
        />
        <Button type="submit" className="ml-4 flex-none">
          {submitText ?? defaultProps.submitText}
        </Button>
      </div>
    </form>
  )
}

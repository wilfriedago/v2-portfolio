import { Button, Input } from "@/components/atoms"
import { EnvelopeIcon } from "@/components/icons"
import { cx } from "@/utils/cx"

type NewsletterProps = React.HTMLAttributes<HTMLFormElement> & {
  title?: string
  description?: string
  submitText?: string
}

const defaultProps: NewsletterProps = {
  title: "Sign up for my newsletter",
  description: "Get notified when I publish something new, or when I have something important to share.",
  submitText: "Subscribe"
}

export const Newsletter = ({ className, title, description, submitText, ...props }: Readonly<NewsletterProps>) => {
  // TODO: Add form submission logic
  return (
    <form className={cx("rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40 dark:bg-zinc-800/10", className)} {...props}>
      <label htmlFor="newsletter-email">
        <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <EnvelopeIcon className="size-6 flex-none fill-zinc-500" />
          <span className="ml-3">{title ?? defaultProps.title}</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{description ?? defaultProps.description}</p>
      </label>

      <div className="mt-6 flex">
        <Input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          aria-label="Fill in your email address"
          placeholder="Your email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(theme(spacing.2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 hocus:border-emerald-500 hocus:outline-none hocus:ring-4 hocus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-700/[0.15] dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:hocus:border-emerald-400 dark:hocus:ring-emerald-400/10 sm:text-sm"
        />
        <Button type="submit" className="ml-4 flex-none">
          {submitText ?? defaultProps.submitText}
        </Button>
      </div>
    </form>
  )
}

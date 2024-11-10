import { Link } from '@/components/atoms'
import { SOCIAL_LINKS } from '@/constants'
import { cx } from '@/utils/cx'

type SocialsProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>

export function Socials({ className, ...props }: SocialsProps) {
  return (
    <section id="socials" className={cx('relative space-y-5', className)} {...props}>
      <ul className="flex flex-col gap-y-5">
        {SOCIAL_LINKS.map(({ href, icon: Icon, title, name }) => (
          <li key={`about-social-link-${href}`}>
            <Link
              href={href}
              title={name}
              className="group flex w-fit gap-x-4 text-sm text-zinc-800 transition-colors hocus:text-emerald-500 dark:text-zinc-200 dark:hocus:text-emerald-500"
            >
              <Icon className="size-6 fill-zinc-500 group-hocus:fill-emerald-500 dark:group-hocus:fill-emerald-500" />
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

import { Link as NextViewTransitionLink } from 'next-view-transitions'

const isLocalLink = (href?: string) => href && (href.startsWith('/') || href.startsWith('#'))

export type LinkProps = React.ComponentProps<typeof NextViewTransitionLink> & {
  title?: string
  openInNewTab?: boolean
  ignoreNextLink?: boolean
}

export const Link = ({ ref, href, rel, prefetch, target, ...props }: LinkProps) => {
  const linkHref = typeof href === 'object' && href !== null ? (href.pathname ?? '') : String(href)

  const { ignoreNextLink, openInNewTab = !isLocalLink(linkHref), ...rest } = props

  const LinkComponent = linkHref.includes('#') || ignoreNextLink ? 'a' : NextViewTransitionLink

  const prefetchValue = LinkComponent === 'a' && (openInNewTab || target === '_blank') ? false : prefetch

  return (
    <LinkComponent
      ref={ref}
      href={linkHref}
      prefetch={prefetchValue}
      {...(openInNewTab ? { rel: `${rel ?? ''} noopener noreferrer`.trim(), target: '_blank' } : {})}
      {...rest}
    />
  )
}

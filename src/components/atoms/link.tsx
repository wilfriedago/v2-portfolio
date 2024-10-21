import { forwardRef } from 'react'
import NextLink from 'next/link'

const isLocalLink = (href?: string) => href && (href.startsWith('/') || href.startsWith('#'))

export type LinkProps = React.ComponentProps<typeof NextLink> & {
  title?: string
  openInNewTab?: boolean
  ignoreNextLink?: boolean
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(({ href, rel, prefetch, target, ...props }, ref) => {
  const linkHref = typeof href === 'object' && href !== null ? (href.pathname ?? '') : String(href)

  const { ignoreNextLink, openInNewTab = !isLocalLink(linkHref), ...rest } = props

  const LinkComponent = linkHref.includes('#') || ignoreNextLink ? 'a' : NextLink

  const prefetchValue = LinkComponent === 'a' && (openInNewTab || target === '_blank') ? false : prefetch

  return (
    <LinkComponent
      ref={ref}
      {...rest}
      href={linkHref}
      prefetch={prefetchValue}
      {...(openInNewTab ? { rel: `${rel ?? ''} noopener noreferrer`.trim(), target: '_blank' } : {})}
    />
  )
})

Link.displayName = 'Link'

export { Link }

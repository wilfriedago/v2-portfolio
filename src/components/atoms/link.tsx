import NextLink from "next/link"
import { forwardRef } from "react"

const isLocalLink = (href?: string) => href && (href.startsWith("/") || href.startsWith("#"))

type LinkProps = React.ComponentProps<typeof NextLink> & {
  title?: string
  openInNewTab?: boolean
  ignoreNextLink?: boolean
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(({ href, target, prefetch, rel, ...props }, ref) => {
  const linkHref = typeof href === "object" && href !== null ? (href.pathname ?? "") : String(href)

  const { openInNewTab = !isLocalLink(linkHref), ignoreNextLink, ...rest } = props

  const LinkComponent = linkHref.includes("#") || ignoreNextLink ? "a" : NextLink

  const prefetchValue = LinkComponent === "a" && (openInNewTab || target === "_blank") ? false : prefetch

  return (
    <LinkComponent
      ref={ref}
      {...rest}
      href={linkHref}
      prefetch={prefetchValue}
      {...(openInNewTab ? { target: "_blank", rel: `${rel ?? ""} noopener noreferrer`.trim() } : {})}
    />
  )
})

Link.displayName = "Link"

export { Link }

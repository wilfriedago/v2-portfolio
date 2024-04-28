import NextLink from "next/link";
import React from "react";

import { cx } from "@/utils/cx";

const isLocalLink = (href?: string) => href && (href.startsWith("/") || href.startsWith("#"));

export type LinkProps = React.ComponentProps<typeof NextLink> & {
  title?: string;
  openInNewTab?: boolean;
  ignoreNextLink?: boolean;
};

export const Link: React.FC<LinkProps> = ({ href, target, prefetch, rel, ...props }) => {
  const linkHref = href instanceof Object ? href.pathname ?? "" : href; // FIXME: Make sure that this is the correct way to get the href, and that it is not a security risk

  const { openInNewTab = !isLocalLink(linkHref), ignoreNextLink, ...rest } = props;

  // Next.js Link does not scroll to elements with id
  const LinkComponent = linkHref.includes("#") || ignoreNextLink ? "a" : NextLink;

  let prefetchValue;

  if (LinkComponent !== "a") {
    if (openInNewTab || target === "_blank") prefetchValue = false;
    else prefetchValue = prefetch;
  }

  return (
    <LinkComponent
      {...rest}
      href={linkHref}
      prefetch={prefetchValue}
      {...(openInNewTab ? { target: "_blank", rel: `${rel ?? ""} noopener noreferrer`.trim() } : {})}
    />
  );
};

export type SocialLinkProps = LinkProps & {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
};

export const SocialLink: React.FC<SocialLinkProps> = ({ href, children, icon: Icon, className, ...props }) => {
  return (
    <Link
      href={href}
      className={cx(
        "group text-sm flex text-zinc-800 transition hocus:text-emerald-500 dark:text-zinc-200 dark:hocus:text-emerald-500",
        className
      )}
      {...props}>
      <Icon className="size-6 flex-none fill-zinc-500 transition group-hocus:fill-emerald-500" />
      <span className="ml-4">{children}</span>
    </Link>
  );
};

import Link from "next/link";

import { tw } from "@/utils/cx";

export const footerLinks = {
  title: "Navigate",
  a11yTitle: "Navigation links",
  links: [
    {
      title: "About",
      href: "/about"
    },
    {
      title: "Blog",
      href: "/blog"
    },
    {
      title: "Projects",
      href: "/projects"
    },
    {
      title: "Uses",
      href: "/uses"
    }
  ]
};

export const FooterLinkList = tw.ul`flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200`;

export const FooterLink = tw(Link)`transition hover:text-teal-500 dark:hover:text-teal-400`;

export const Footer: React.FC = () => {
  return (
    <footer className="mt-32 flex-none">
      <div className="sm:px-8">
        <div className="mx-auto w-full max-w-7xl lg:px-8">
          <div className="border-t border-zinc-100 pb-16 pt-10 dark:border-zinc-700/40">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-5xl">
                <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                  <FooterLinkList title={footerLinks.title}>
                    <h3 className="sr-only">{footerLinks.a11yTitle}</h3>
                    {footerLinks.links.map(({ title, href }) => (
                      <Link key={title} href={href}>
                        {title}
                      </Link>
                    ))}
                  </FooterLinkList>
                  <p className="text-sm text-zinc-400 dark:text-zinc-500">
                    &copy; {new Date().getFullYear()} Wilfried AGO. All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

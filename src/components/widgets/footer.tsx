import { Link } from "@/components/core";
import { PAGES } from "@/shared/constants";
import { getCurrentYear } from "@/utils/date";

import { Clock } from "./clock";

const footerLinksGroups = [
  {
    title: "Navigate",
    a11yTitle: "Navigation links",
    links: [
      {
        title: "Home",
        href: PAGES.HOME
      },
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
        title: "Uses",
        href: PAGES.USES
      }
    ]
  },
  {
    title: "Misc",
    a11yTitle: "Miscellaneous links",
    links: [
      {
        title: "Contact",
        href: PAGES.CONTACT
      },
      {
        title: "RSS Feed",
        href: "/feed.xml"
      },
      {
        title: "Colophon",
        href: PAGES.COLOPHON
      },
      {
        title: "Back to Top",
        href: "#header"
      }
    ]
  }
];

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 flex-none sm:mt-32">
      <div className="sm:px-8">
        <div className="mx-auto w-full max-w-7xl lg:px-8">
          <div className="border-t border-zinc-100 dark:border-zinc-700/40">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl py-10 lg:max-w-5xl">
                <div className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row md:items-end">
                  <Clock />
                  <div className="flex justify-end gap-x-40 md:flex-1">
                    {footerLinksGroups.map((group) => (
                      <div key={group.title} className="flex flex-col gap-3 sm:row-span-2">
                        <p className="m-0 select-none text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          {group.title}
                        </p>
                        <ul
                          title={group.a11yTitle}
                          aria-label={group.a11yTitle}
                          className="flex flex-col flex-wrap justify-center gap-2 gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {group.links.map((link) => (
                            <li key={link.title}>
                              <Link title={link.title} href={link.href} prefetch={false} className="underline">
                                {link.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <span className="flex w-full flex-1 justify-center border-t border-zinc-100 py-6 text-sm text-zinc-400 dark:border-zinc-700/40">
                &copy; {getCurrentYear()} Wilfried AGO. All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

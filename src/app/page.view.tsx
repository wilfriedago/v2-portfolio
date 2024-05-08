import { Link } from "@/components/core"
import { GithubIcon, InstagramIcon, LinkedInIcon, XTwitterIcon } from "@/components/icons"
import { Newsletter, Resume } from "@/components/widgets"
import { PostCard } from "@/features/posts/components"
import { getAllPosts } from "@/features/posts/services"
import { LINKS, PAGES } from "@/shared/constants"

const SocialLinks = [
  {
    title: "Check out my GitHub profile",
    icon: GithubIcon,
    href: LINKS.GITHUB
  },
  {
    title: "Connect with me on LinkedIn",
    icon: LinkedInIcon,
    href: LINKS.LINKEDIN
  },
  {
    title: "Follow me on X",
    icon: XTwitterIcon,
    href: LINKS.XTWITTER
  },
  {
    title: "Follow me on Instagram",
    icon: InstagramIcon,
    href: LINKS.INSTAGRAM
  }
]

export default function HomePageView() {
  const { items: posts } = getAllPosts(1, 3)

  return (
    <>
      <section className="max-w-3xl space-y-6">
        <h1 className="text-zinc-900 dark:text-zinc-200">Full-stack software engineer, OSS contributor, and occasional blogger.</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          I’m Spencer, a software designer and entrepreneur based in New York City. I’m the founder and CEO of Planetaria, where we develop
          technologies that empower regular people to explore space on their own terms.
        </p>
        <ul className="flex gap-x-6 leading-6">
          {SocialLinks.map((link) => (
            <li key={link.title}>
              <Link
                href={link.href}
                title={link.title}
                aria-label={link.title}
                className="group flex min-h-11 min-w-11 items-center justify-center rounded-md bg-transparent p-2 hocus:bg-emerald-500/20 dark:hocus:bg-emerald-500/10">
                <link.icon className="size-6 fill-zinc-500 group-hocus:fill-zinc-900 dark:group-hocus:fill-zinc-300" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <h2 className="text-zinc-900 dark:text-zinc-200">Latest articles</h2>

          <div className="flex flex-col gap-16">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          <Link className="mt-5 w-fit text-sm underline" href={PAGES.BLOG}>
            View all posts
          </Link>
        </div>
        <div className="space-y-10 lg:pl-16 xl:pl-24">
          <Resume />
          <Newsletter />
        </div>
      </section>
    </>
  )
}

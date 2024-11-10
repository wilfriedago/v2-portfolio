import { Image } from '@/components/atoms'
import { FlipWords } from '@/components/molecules'
import { Activities, Experiences, Skills, Socials } from '@/components/organisms'
import { METADATA, PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'profile',
  path: PAGES.ABOUT,
  title: 'About',
  description: 'I\'m Spencer Sharp. I live in New York City, where I design the future.',
  keywords: ['bio', 'biography', 'information', 'about', 'career']
})

const { author } = METADATA

export default function AboutPage() {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:gap-y-32 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
      <figure className="flex flex-col items-center pl-0 lg:pl-28">
        <Image
          className="block aspect-square rotate-0 rounded-2xl bg-zinc-100 object-cover grayscale transition-all duration-500 hover:grayscale-0 dark:bg-zinc-800 sm:mb-5 lg:rotate-3 lg:hover:rotate-0"
          src={author.avatarUrl}
          alt={author.name}
          height={400}
          width={400}
          priority
        />
        <figcaption className="pr-0 text-xs italic text-zinc-500 dark:text-zinc-400 lg:self-end lg:pr-20">
          What a handsome devil I am — and so modest, too!
        </figcaption>
      </figure>

      <div className="flex flex-col gap-y-14 lg:order-first lg:row-span-2">
        <div>
          <h1 className="mb-10 mt-0 lg:mt-20">
            I’m Will. I design the
            <FlipWords words={['better.', 'cute.', 'beautiful.', 'modern.']} className="tracking-[-0.10em]" />
          </h1>
          <div className="space-y-5">
            <p>
              I’ve loved making things for as long as I can remember, and wrote my first program when I was 6 years old, just two weeks after
              my mom brought home the brand new Macintosh LC 550 that I taught myself to type on.
            </p>
            <p>
              Today, I’m the founder of Planetary, where we’re working on civilian space suits and manned shuttle kits you can assemble at
              home so that the next generation of kids really
              &nbsp;
              <em>can</em>
              &nbsp;
              make it to orbit — from the comfort of their own backyards.
            </p>
          </div>
        </div>
        <Skills />
        <Experiences />
      </div>
      <div className="flex flex-col gap-y-14 p-0 lg:pl-20">
        <Socials className="lg:order-last lg:self-end lg:pr-10" />
        <Activities className="order-first lg:order-last" />
      </div>
    </div>
  )
}

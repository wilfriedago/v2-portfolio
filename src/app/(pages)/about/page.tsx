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
    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:gap-y-20 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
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
            Hi I'm Will, and I build digital experiences that people
            <FlipWords words={['remember.', 'love.', 'trust.', 'use.']} />
          </h1>
          <div className="space-y-5">
            <p>
              Computers have been keeping me awake for as long as I can remember. It all started with a Windows XP 32(x86), P55C, 512MB RAM, and 32GB HDD. I was 13 years old, and I was hooked. I spent my days and nights learning how to make the computer do what I wanted it to do. I was a gamer, a beat-maker, a graphic-designer, a hacker, a coder, and a dreamer.
            </p>
            <p>
              Nowadays I spend most of my time architecting, and developing APIs. I'm a software engineer by trade, but at heart, I'm still that curious kid who loves solving problems, pushing boundaries, and creating something out of nothing. Whether it's crafting elegant code, building intuitive interfaces, or optimizing performance, I thrive on bringing ideas to life and making technology more human.
            </p>
            <p>
              When I'm not coding, you can find me exploring new productivity tools, reading about the latest tech trends, or listening to podcasts. I'm also a big fan of music. I'm always up for a good conversation, so feel free to reach out if you want to chat about tech, design, or anything in between.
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

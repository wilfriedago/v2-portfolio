"use client";

import { motion } from "framer-motion";

import { Image, Link } from "@/components/core";
import { EnvelopeIcon, GithubIcon, InstagramIcon, LinkedInIcon, XTwitterIcon } from "@/components/icons";
import { useWindowSize } from "@/hooks";
import { LINKS } from "@/shared/constants";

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
  },
  {
    title: "Send me an email",
    icon: EnvelopeIcon,
    href: LINKS.EMAIL
  }
];

export default function AboutPageView() {
  const { width } = useWindowSize();

  const isMobile = width && width < 1024;

  const imageVariants = {
    desktop: { rotate: 5, scale: 1.05 },
    mobile: { rotate: 0, scale: 1 }
  };

  return (
    <section className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
      <div className="flex justify-center pl-0 lg:pl-20">
        <motion.div
          animate={isMobile ? "mobile" : "desktop"}
          variants={imageVariants}
          transition={{ type: "spring", delay: 0.2, damping: 5, stiffness: 100 }}
          className="max-w-xs lg:max-w-none">
          <Image
            src="/images/portrait.jpg"
            alt="Spencer Sharp"
            width={400}
            height={400}
            className="aspect-square rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
          />
        </motion.div>
      </div>
      <div className="lg:order-first lg:row-span-2">
        <h1 className="mt-0 text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl lg:mt-20">
          I’m Spencer Sharp. I live in New York City, where I design the future.
        </h1>
        <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
          <p>
            I’ve loved making things for as long as I can remember, and wrote my first program when I was 6 years old, just two weeks after
            my mom brought home the brand new Macintosh LC 550 that I taught myself to type on.
          </p>
          <p>
            The only thing I loved more than computers as a kid was space. When I was 8, I climbed the 40-foot oak tree at the back of our
            yard while wearing my older sister’s motorcycle helmet, counted down from three, and jumped — hoping the tree was tall enough
            that with just a bit of momentum I’d be able to get to orbit.
          </p>
          <p>
            I spent the next few summers indoors working on a rocket design, while I recovered from the multiple surgeries it took to fix my
            badly broken legs. It took nine iterations, but when I was 15 I sent my dad’s Blackberry into orbit and was able to transmit a
            photo back down to our family computer from space.
          </p>
          <p>
            Today, I’m the founder of Planetaria, where we’re working on civilian space suits and manned shuttle kits you can assemble at
            home so that the next generation of kids really <em>can</em> make it to orbit — from the comfort of their own backyards.
          </p>
        </div>
      </div>
      <div className="lg:pl-20">
        <ul className="flex flex-col gap-y-6">
          {SocialLinks.map(({ title, icon: Icon, href }) => (
            <Link
              key={title}
              title={title}
              href={href}
              className="group flex gap-x-4 text-sm text-zinc-800 transition-colors last:border-t last:border-zinc-500/50 last:pt-4 hocus:text-emerald-500 dark:text-zinc-200 dark:hocus:text-emerald-500">
              <Icon className="size-6 fill-zinc-500 group-hocus:fill-emerald-500 dark:group-hocus:fill-emerald-500" />
              {title}
            </Link>
          ))}
        </ul>
      </div>
    </section>
  );
}

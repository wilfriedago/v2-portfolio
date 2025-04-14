import {
  CssIcon,
  GitIcon,
  HtmlIcon,
  JavaIcon,
  JavascriptIcon,
  KotlinIcon,
  MongodbIcon,
  NextjsIcon,
  NodejsIcon,
  PostgresqlIcon,
  ReactIcon,
  SpringBootIcon,
  TailwindIcon,
  TypescriptIcon,
  VitestIcon
} from '~/components/atoms/icons'

/** Site metadata */
export const METADATA = {
  siteName: 'Wilfried AGO - Full-stack Software Engineer',
  siteShortName: '',
  description: 'My personal portfolio website',
  baseUrl: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  author: {
    handle: '@wilfriedago',
    name: 'Wilfried AGO',
    email: 'me@wilfriedago.dev',
    website: 'https://wilfriedago.dev',
    description: 'Full-stack Software Engineer based in Cotonou, Benin. I love building software solutions that solve real-world problems.',
    avatarUrl: '/images/me-ghibli.png',
    country: 'Benin',
    resume: '/resume.pdf'
  },
  blog: {
    title: 'Wilfried AGO Blog',
    description: 'My personal blog where I write about software engineering, web development, and more.'
  }
}

/** Experiences */
export const EXPERIENCES = [
  {
    title: 'Back-End Software Engineer',
    highlights: [
      'I work as a Backend Software Engineer at BFT Group, where I develop backend services for web and mobile applications.',
      'I lead a team of talented developers and designers to create high-quality software that solves real-world problems.'
    ],
    start: new Date(2024, 8, 5),
    end: new Date(),
    location: 'Cotonou, Bénin',
    company: {
      name: 'BFT Group',
      logo: '/images/logos/bft-group.png',
      url: 'https://bftgroup.co'
    }
  },
  {
    title: 'Full-Stack Software Engineer',
    start: new Date(2023, 11, 5),
    end: new Date(2024, 8, 5),
    location: 'Cotonou, Bénin',
    company: {
      name: 'Agence Benco',
      logo: '/images/logos/agence-benco.svg',
      url: 'https://agencebenco.com'
    }
  },
  {
    title: 'Full-Stack Web Developer (Internship)',
    start: new Date(2022, 12, 1),
    end: new Date(2023, 5, 1),
    location: 'Cotonou, Bénin',
    company: {
      name: 'TEC SARL',
      logo: '/images/logos/tec-sarl.png',
      url: 'https://www.tec-sarl.com'
    }
  },
  {
    title: 'Full-Stack Web Developer (Freelance)',
    start: new Date(2022, 2, 5),
    end: new Date(2024, 8, 1),
    location: 'Cotonou, Bénin',
    company: {
      name: 'Les Éditions du Flamboyant & Co.',
      logo: '/images/logos/efc.png',
      url: 'https://leseditionsflamboyantcm.com'
    }
  }
]

export type Experience = typeof EXPERIENCES[number]

/** Skills */
export const SKILLS = [
  { name: 'TypeScript', icon: TypescriptIcon },
  { name: 'HTML', icon: HtmlIcon },
  { name: 'JavaScript', icon: JavascriptIcon },
  { name: 'Vitest', icon: VitestIcon },
  { name: 'React', icon: ReactIcon },
  { name: 'Tailwind CSS', icon: TailwindIcon },
  { name: 'Spring Boot', icon: SpringBootIcon },
  { name: 'Mongo DB', icon: MongodbIcon },
  { name: 'PostgreSQL', icon: PostgresqlIcon },
  { name: 'Next.js', icon: NextjsIcon },
  { name: 'Node.js', icon: NodejsIcon },
  { name: 'Git', icon: GitIcon },
  { name: 'Kotlin', icon: KotlinIcon },
  { name: 'CSS', icon: CssIcon },
  { name: 'Java', icon: JavaIcon }
]

export type Skill = typeof SKILLS[number]

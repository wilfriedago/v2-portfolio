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
} from '@/components/atoms/icons'

/** Site metadata */
export const METADATA = {
  title: 'Wilfried AGO – Full-stack Software Engineer',
  description: 'My personal portfolio website',
  locale: 'en_US',
  url: process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://localhost:3000',
  author: {
    handle: '@wilfriedago',
    name: 'Wilfried AGO',
    email: 'me@wilfriedago.dev',
    website: 'https://wilfriedago.dev',
    description: 'Full-stack Software Engineer based in Cotonou, Benin. I love building software solutions that solve real-world problems.',
    avatarUrl: '/images/me.jpg',
    country: 'Benin',
    resume: '/resume.pdf'
  }
}

/** Experiences */
export const EXPERIENCES = [
  {
    type: 'work',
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
    type: 'work',
    title: 'Full-Stack Software Engineer',
    highlights: [],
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
    type: 'education',
    title: 'Back-End Software Engineering',
    highlights: [
      'I worked as a Backend Software Engineer at BFT Group, where I developed backend services for web and mobile applications.',
      'I used technologies like Node.js, Express, MongoDB, and PostgreSQL to build scalable and reliable backend systems.'
    ],
    start: new Date(2023, 5, 5),
    end: new Date(2023, 10, 5),
    location: 'Cotonou, Bénin',
    company: {
      name: 'Sourcemind',
      logo: '/images/logos/sourcemind.svg',
      url: 'https://sourcemind.com/benin'
    }
  },
  {
    type: 'education',
    title: 'Bachelor of Science in Computer Science',
    highlights: [
      'I studied Computer Science at ESGIS Bénin, where I learned the fundamentals of computer science and software engineering.',
      'I graduated with honors and received my Bachelor of Science degree in Computer Science.'
    ],
    start: new Date(2019, 9, 30),
    end: new Date(2023, 6, 30),
    location: 'Cotonou, Bénin',
    company: {
      name: 'ESGIS Bénin',
      logo: '/images/logos/esgis.png',
      url: 'https://www.esgis.bj'
    }
  },
  {
    type: 'work',
    title: 'Full-Stack Web Developer (Intern)',
    highlights: [],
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
    type: 'work',
    title: 'Full-Stack Web Developer',
    highlights: [],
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

/** Projects */
export const PROJECTS = [
  {
    title: 'Planetaria',
    description: 'Creating technology to empower civilians to explore space on their own terms.',
    link: { href: 'https://planetaria.tech', label: 'planetaria.tech' },
    logo: '/images/projects/planetaria.png'
  },
  {
    title: 'Animaginary',
    description: 'High performance web animation library, hand-written in optimized WASM.',
    link: { href: '#', label: 'github.com' },
    logo: '/images/projects/animaginary.png'
  },
  {
    title: 'HelioStream',
    description: 'Real-time video streaming library, optimized for interstellar transmission.',
    link: { href: '#', label: 'github.com' },
    logo: '/images/projects/heliostream.png'
  },
  {
    title: 'cosmOS',
    description: 'The operating system that powers our Planetaria space shuttles.',
    link: { href: '#', label: 'github.com' },
    logo: '/images/projects/cosmos.png'
  },
  {
    title: 'OpenShuttle',
    description: 'The schematics for the first rocket I designed that successfully made it to orbit.',
    link: { href: '#', label: 'github.com' },
    logo: '/images/projects/openshuttle.png'
  }
]

export type Project = typeof PROJECTS[number]

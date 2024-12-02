import { SKILLS } from '@/constants'
import { cx } from '@/utils/cx'

type SkillsProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>

export const Skills = ({ className, ...props }: SkillsProps) => {
  return (
    <section id="skills" className={cx('relative space-y-5', className)} {...props}>
      <header className="space-y-2.5">
        <h2>Skills</h2>
        <p>
          I've been working with these technologies and tools lately. Here's a list of the things I've been using.
        </p>
      </header>
      <ul className="flex flex-wrap items-center gap-2.5">
        {SKILLS.map(({ icon: Icon, name }) => (
          <li key={name} className="block">
            <span className="flex min-h-9 cursor-default items-center gap-1.5 rounded-md border border-zinc-400/50 py-1.5 pl-3 pr-3.5 font-medium transition-colors hover:bg-emerald-500/10">
              <Icon className="size-4" />
              <span className="text-sm">{name}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

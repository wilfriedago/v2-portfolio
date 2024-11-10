import { CodingActivity, MusicActivity } from '@/components/molecules'
import { cx } from '@/utils/cx'

type ActivitiesProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>

export async function Activities({ className, ...props }: ActivitiesProps) {
  return (
    <section id="activities" className={cx('relative space-y-5', className)} {...props}>
      <header className="space-y-2.5 text-start lg:text-end">
        <h2>Activities</h2>
        <p>I enjoy learning new things and working on projects. Here are some of the things I've been up to lately.</p>
      </header>
      <div className="flex flex-col gap-y-10">
        <CodingActivity />
        <MusicActivity />
      </div>
    </section>
  )
}

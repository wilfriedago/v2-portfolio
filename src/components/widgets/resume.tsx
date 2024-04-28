import { Image } from "@/components/core";
import { BriefcaseIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { getTodayUTC } from "@/utils/date";

const experiences = [
  {
    company: "Planetaria",
    title: "CEO",
    logoUrl: "/images/logos/planetaria.svg",
    start: {
      label: "Jan 2021",
      dateTime: "2021-01-01"
    },
    end: {
      label: "Present",
      dateTime: getTodayUTC().toDateString().split("T")[0]
    }
  },
  {
    company: "Airbnb",
    title: "Product Designer",
    logoUrl: "/images/logos/airbnb.svg",
    start: {
      label: "Mar 2014",
      dateTime: "2014-03-01"
    },
    end: {
      label: "Sep 2019",
      dateTime: "2019-09-01"
    }
  },
  {
    company: "Facebook",
    title: "iOS Software Engineer",
    logoUrl: "/images/logos/facebook.svg",
    start: {
      label: "Dec 2012",
      dateTime: "2012-12-01"
    },
    end: {
      label: "Feb 2014",
      dateTime: "2014-02-01"
    }
  },
  {
    company: "Starbucks",
    title: "Shift Supervisor",
    logoUrl: "/images/logos/starbucks.svg",
    start: {
      label: "Jan 2010",
      dateTime: "2010-01-01"
    },
    end: {
      label: "Aug 2012",
      dateTime: "2012-08-01"
    }
  }
];

export const Resume = () => {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="mb-6 flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="size-6 flex-none" />
        <span className="ml-3">Work Experiences</span>
      </h2>
      <ol className="mb-6 space-y-4">
        {experiences.map(({ title, company, logoUrl, start, end }) => (
          <li key={company + title} className="flex gap-4">
            <div className="relative mt-1 flex size-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image src={logoUrl} alt={`${company} logo`} className="size-7" width={40} height={40} unoptimized />
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dt className="sr-only">Company</dt>
              <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">{company}</dd>
              <dt className="sr-only">Role</dt>
              <dd className="text-xs text-zinc-500 dark:text-zinc-400">{title}</dd>
              <dt className="sr-only">Date</dt>
              <dd className="ml-auto text-xs text-zinc-500 dark:text-zinc-400" aria-label={`${start.dateTime} until ${end.dateTime}`}>
                <time dateTime={start.dateTime}>{start.label}</time>
                <span aria-hidden="true">&nbsp;—&nbsp;</span>
                <time dateTime={end.dateTime}>{end.label}</time>
              </dd>
            </dl>
          </li>
        ))}
      </ol>
      <ButtonLink title="Download my resume" href="/pdfs/resume.pdf" variant="secondary" className="group w-full" openInNewTab>
        Download Resume
      </ButtonLink>
    </div>
  );
};

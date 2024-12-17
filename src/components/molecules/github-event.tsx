import type { RestEndpointMethodTypes } from '@octokit/rest'
import {
  CommentIcon,
  FeedPublicIcon,
  GitBranchIcon,
  GitCommitIcon,
  GitPullRequestIcon,
  IssueClosedIcon,
  IssueOpenedIcon,
  IssueReopenedIcon,
  IssueTrackedByIcon,
  IssueTracksIcon,
  RepoForkedIcon,
  RepoIcon,
  StarIcon,
  TagIcon
} from '@primer/octicons-react'
import { useTranslations } from 'next-intl'

const EventDate = ({ date }: { date: string | null }) => {
  const t = useTranslations('component.molecules.github-event')
  if (!date) {
    return (
      <div className="shrink-0 text-zinc-300">
        {t('recently')}
      </div>
    )
  }

  return (
    <div className="shrink-0 text-zinc-300">
      {new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })}
    </div>
  )
}

interface GitHubEventProps {
  event: RestEndpointMethodTypes['activity']['listPublicEventsForUser']['response']['data'][0]
}

const PushEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')

  // https://github.com/octokit/rest.js/issues/128
  const commits = (
    event.payload as {
      commits: {
        sha: string
        author: {
          email: string
          name: string
        }
        message: string
        distinct: boolean
      }[]
    }
  ).commits

  return (
    <div className="flex items-center gap-4">
      <GitCommitIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('push-event', {
          commitCount: commits.length,
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const PullRequestEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')

  const pullRequest = (
    event.payload as {
      pull_request: {
        title: string
        user: {
          login: string
        }
      }
    }
  ).pull_request

  return (
    <div className="flex items-center gap-4">
      <GitPullRequestIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('pull-request-event', {
          user: pullRequest.user.login,
          title: pullRequest.title,
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const IssuesEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  const action = (event.payload).action

  let Icon = IssueOpenedIcon

  if (action === 'reopened' || action === 'edited') {
    Icon = IssueReopenedIcon
  } else if (action === 'closed') {
    Icon = IssueClosedIcon
  } else if (action === 'assigned' || action === 'unassigned') {
    Icon = IssueTrackedByIcon
  } else if (action === 'labeled' || action === 'unlabeled') {
    Icon = IssueTracksIcon
  }

  return (
    <div className="flex items-center gap-4">
      <Icon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('issue-event', {
          actor: event.actor.login,
          action,
          title: event.payload.issue?.title,
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const PublicEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  return (
    <div className="flex items-center gap-4">
      <FeedPublicIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('public-event', {
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const IssueCommentEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  return (
    <div className="flex items-center gap-4">
      <CommentIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('issue-comment-event', {
          title: event.payload.issue?.title,
          number: event.payload.issue?.number
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const CreateEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  let Icon = GitBranchIcon
  const refType = (
    event.payload as { ref_type: 'branch' | 'repository' | 'tag' }
  ).ref_type

  if (refType === 'repository') {
    Icon = RepoIcon
  } else if (refType === 'tag') {
    Icon = TagIcon
  }

  return (
    <div className="flex items-center gap-4">
      <Icon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('create-event', {
          refType,
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const DeleteEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  const refType = (event.payload as { ref_type: 'branch' | 'tag' }).ref_type
  const Icon = refType === 'branch' ? GitBranchIcon : TagIcon

  return (
    <div className="flex items-center gap-4">
      <Icon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('delete-event', {
          refType,
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const WatchEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  return (
    <div className="flex items-center gap-4">
      <StarIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('watch-event', {
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const ForkEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  return (
    <div className="flex items-center gap-4">
      <RepoForkedIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('fork-event', {
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const PullRequestReviewEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  const pullRequest = (
    event.payload as {
      pull_request: {
        title: string
        number: number
      }
    }
  ).pull_request

  return (
    <div className="flex items-center gap-4">
      <GitPullRequestIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('pull-request-review-event', {
          title: pullRequest.title,
          number: pullRequest.number
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const PullRequestReviewCommentEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  const pullRequest = (
    event.payload as {
      pull_request: {
        title: string
        number: number
      }
    }
  ).pull_request

  return (
    <div className="flex items-center gap-4">
      <GitPullRequestIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('pull-request-review-comment-event', {
          title: pullRequest.title,
          number: pullRequest.number
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

const PullRequestReviewThreadEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')
  return (
    <div className="group flex items-center gap-4">
      <GitPullRequestIcon className="size-4 shrink-0" />
      <div className="flex-1 truncate">
        {t('pull-request-review-thread-event', {
          action: event.payload.action,
          repoName: event.repo.name
        })}
      </div>
      <EventDate date={event.created_at} />
    </div>
  )
}

type EventType =
  | 'CommitCommentEvent'
  | 'CreateEvent'
  | 'DeleteEvent'
  | 'ForkEvent'
  | 'GollumEvent'
  | 'IssueCommentEvent'
  | 'IssuesEvent'
  | 'MemberEvent'
  | 'PublicEvent'
  | 'PullRequestEvent'
  | 'PullRequestReviewEvent'
  | 'PullRequestReviewCommentEvent'
  | 'PullRequestReviewThreadEvent'
  | 'PushEvent'
  | 'ReleaseEvent'
  | 'SponsorshipEvent'
  | 'WatchEvent'

export const GitHubEvent = ({ event }: GitHubEventProps) => {
  switch (event.type as EventType) {
    case 'PushEvent':
      return <PushEvent event={event} />
    case 'PullRequestEvent':
      return <PullRequestEvent event={event} />
    case 'WatchEvent':
      return <WatchEvent event={event} />
    case 'ForkEvent':
      return <ForkEvent event={event} />
    case 'PullRequestReviewEvent':
      return <PullRequestReviewEvent event={event} />
    case 'PullRequestReviewCommentEvent':
      return <PullRequestReviewCommentEvent event={event} />
    case 'PullRequestReviewThreadEvent':
      return <PullRequestReviewThreadEvent event={event} />
    case 'PublicEvent':
      return <PublicEvent event={event} />
    case 'IssueCommentEvent':
      return <IssueCommentEvent event={event} />
    case 'CreateEvent':
      return <CreateEvent event={event} />
    case 'DeleteEvent':
      return <DeleteEvent event={event} />
    case 'IssuesEvent':
      return <IssuesEvent event={event} />
    default:
      return null
  }
}

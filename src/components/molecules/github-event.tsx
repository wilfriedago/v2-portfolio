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

  return (
    <div className="shrink-0 text-zinc-300">
      {!date
        ? t('recently')
        : new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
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

type GitHubEventProps = {
  event: RestEndpointMethodTypes['activity']['listPublicEventsForUser']['response']['data'][0]
}

export const GitHubEvent = ({ event }: GitHubEventProps) => {
  const t = useTranslations('component.molecules.github-event')

  switch (event.type as EventType) {
    // ? PushEvent - Triggered when a commit is pushed to a repository.
    case 'PushEvent': {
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

    // ? PullRequestEvent - Triggered when a pull request is assigned, unassigned, labeled, unlabeled, opened, edited, closed, reopened, or synchronized.
    case 'PullRequestEvent': {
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

    // ? WatchEvent - Triggered when a user stars a repository.
    case 'WatchEvent': {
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

    // ? ForkEvent - Triggered when a user forks a repository.
    case 'ForkEvent': {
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

    // ? PullRequestReviewEvent - Triggered when a pull request review is submitted into a non-pending state, the body is edited, or the review is dismissed.
    case 'PullRequestReviewEvent': {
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

    // ? PullRequestReviewCommentEvent - Triggered when a comment on a pull request's unified diff is created, edited, or deleted (in the Files Changed tab).
    case 'PullRequestReviewCommentEvent': {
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

    // ? PullRequestReviewThreadEvent - Triggered when a comment on a pull request's unified diff is created, edited, or deleted (in the Conversation tab).
    case 'PullRequestReviewThreadEvent': {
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

    // ? PublicEvent - Triggered when a private repository is open sourced. Without a doubt: the best GitHub event.
    case 'PublicEvent': {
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

    // ? IssueCommentEvent - Triggered when an issue comment is created, edited, or deleted.
    case 'IssueCommentEvent': {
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

    // ? CreateEvent - Represents a created repository, branch, or tag.
    case 'CreateEvent': {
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

    // ? DeleteEvent - Represents a deleted branch or tag.
    case 'DeleteEvent': {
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

    // ? IssuesEvent - Triggered when an issue is assigned, unassigned, labeled, unlabeled, opened, edited, closed, reopened, or when a pull request
    case 'IssuesEvent': {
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

    default:
      return null
  }
}

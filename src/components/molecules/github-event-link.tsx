import type { RestEndpointMethodTypes } from '@octokit/rest'
import { useTranslations } from 'next-intl'

import { Link } from '../atoms'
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
} from '../atoms/icons'

type GitHubEvent = RestEndpointMethodTypes['activity']['listPublicEventsForUser']['response']['data'][0]

type GitHubEventLinkItemProps = {
  event: GitHubEvent
  icon: React.ElementType
  text: string
}

function GitHubEventLinkItem({ icon: Icon, text, event }: GitHubEventLinkItemProps) {
  const t = useTranslations('components.molecules.github-event')

  return (
    <Link href={event.repo.url.replace('https://api.github.com/repos/', 'https://github.com/')} aria-label={text} className="flex items-center gap-2 text-sm group">
      <Icon className="size-4 shrink-0 dark:group-hocus:fill-emerald-500 duration-0 group-hocus:fill-emerald-700 fill-zinc-950 dark:fill-zinc-50" />
      <div className="flex-1 truncate dark:group-hocus:text-emerald-500 group-hocus:text-emerald-700">{text}</div>
      <div className="shrink-0 dark:group-hocus:text-emerald-500 group-hocus:text-emerald-700">
        {event.created_at ? new Date(event.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : t('recently')}
      </div>
    </Link>
  )
}

type GitHubEventType =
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

export function GitHubEventLink({ event }: { event: GitHubEvent }) {
  const t = useTranslations('components.molecules.github-event')

  switch (event.type as GitHubEventType) {
    // ? PushEvent - Triggered when a commit is pushed to a repository.
    case 'PushEvent': {
      // https://github.com/octokit/rest.js/issues/128
      const commits = (
        event.payload as {
          commits: {
            sha: string
            author: { email: string, name: string }
            message: string
            distinct: boolean
          }[]
        }
      ).commits

      return (
        <GitHubEventLinkItem
          event={event}
          icon={GitCommitIcon}
          text={t('push-event', {
            commitCount: commits.length,
            repoName: event.repo.name
          })}
        />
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
        <GitHubEventLinkItem
          event={event}
          icon={GitPullRequestIcon}
          text={t('pull-request-event', {
            user: pullRequest.user.login,
            title: pullRequest.title,
            repoName: event.repo.name
          })}
        />
      )
    }

    // ? WatchEvent - Triggered when a user stars a repository.
    case 'WatchEvent': {
      return (
        <GitHubEventLinkItem
          event={event}
          icon={StarIcon}
          text={t('watch-event', {
            repoName: event.repo.name
          })}
        />
      )
    }

    // ? ForkEvent - Triggered when a user forks a repository.
    case 'ForkEvent': {
      return (
        <GitHubEventLinkItem
          event={event}
          icon={RepoForkedIcon}
          text={t('fork-event', {
            repoName: event.repo.name
          })}
        />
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
        <GitHubEventLinkItem
          event={event}
          icon={GitPullRequestIcon}
          text={t('pull-request-review-event', {
            title: pullRequest.title,
            number: pullRequest.number
          })}
        />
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
        <GitHubEventLinkItem
          event={event}
          icon={GitPullRequestIcon}
          text={t('pull-request-review-comment-event', {
            title: pullRequest.title,
            number: pullRequest.number
          })}
        />
      )
    }

    // ? PullRequestReviewThreadEvent - Triggered when a comment on a pull request's unified diff is created, edited, or deleted (in the Conversation tab).
    case 'PullRequestReviewThreadEvent': {
      return (
        <GitHubEventLinkItem
          event={event}
          icon={GitPullRequestIcon}
          text={t('pull-request-review-thread-event', {
            action: event.payload.action!,
            repoName: event.repo.name
          })}
        />
      )
    }

    // ? PublicEvent - Triggered when a private repository is open sourced. Without a doubt: the best GitHub event.
    case 'PublicEvent': {
      return (
        <GitHubEventLinkItem
          event={event}
          icon={FeedPublicIcon}
          text={t('public-event', {
            repoName: event.repo.name
          })}
        />
      )
    }

    // ? IssueCommentEvent - Triggered when an issue comment is created, edited, or deleted.
    case 'IssueCommentEvent': {
      return (
        <GitHubEventLinkItem
          event={event}
          icon={CommentIcon}
          text={t('issue-comment-event', {
            title: event.payload.issue!.title,
            number: event.payload.issue!.number
          })}
        />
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
        <GitHubEventLinkItem
          event={event}
          icon={Icon}
          text={t('create-event', {
            refType,
            repoName: event.repo.name
          })}
        />
      )
    }

    // ? DeleteEvent - Represents a deleted branch or tag.
    case 'DeleteEvent': {
      const refType = (event.payload as { ref_type: 'branch' | 'tag' }).ref_type
      const Icon = refType === 'branch' ? GitBranchIcon : TagIcon

      return (
        <GitHubEventLinkItem
          event={event}
          icon={Icon}
          text={t('delete-event', {
            refType,
            repoName: event.repo.name
          })}
        />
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
        <GitHubEventLinkItem
          event={event}
          icon={Icon}
          text={t('issue-event', {
            action: action!,
            title: event.payload.issue!.title,
            number: event.payload.issue!.number,
            repoName: event.repo.name
          })}
        />
      )
    }

    case 'CommitCommentEvent': {
      throw new Error('Not implemented yet: "CommitCommentEvent" case')
    }

    case 'GollumEvent': {
      throw new Error('Not implemented yet: "GollumEvent" case')
    }

    case 'MemberEvent': {
      throw new Error('Not implemented yet: "MemberEvent" case')
    }

    case 'ReleaseEvent': {
      throw new Error('Not implemented yet: "ReleaseEvent" case')
    }

    case 'SponsorshipEvent': {
      throw new Error('Not implemented yet: "SponsorshipEvent" case')
    }

    default:
      return null
  }
}

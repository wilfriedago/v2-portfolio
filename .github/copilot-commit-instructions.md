Generate a git commit message following the Conventional Commits specification:

Format:
<type>(<scope>): <description>
[blank line]
[body]
[blank line]
[footer]

Requirements:

- Type must be one of: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert
- Scope should be in parentheses and describe the section of code affected
- Description should be in present tense, lowercase, and under 70 characters
- Body (optional) should explain the what and why (not how), in list format and lines under 100 characters.
- Footer (optional) should reference issues/PRs (Refs: #JRA-456) or breaking changes Breaking change format
- BREAKING CHANGE: <description> Note: The issue number can be automatically extracted from the branch name. For example, if the branch name is feat/JRA-34-integrate-auth, the issue ID is JRA-34.

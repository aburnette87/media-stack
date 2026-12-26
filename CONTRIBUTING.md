# Contributing

Read the [working instructions](AGENTS.md), [Git workflow](docs/git-workflow.md), and [operating permissions](docs/permissions.md). Check the instructions in the affected application directory before making changes.

1. Fetch `origin` and start one branch per independent change from the latest `origin/main`, in a dedicated worktree where practical.
2. Validate the change and review the staged diff for scope and sensitive material. Commit using Conventional Commits.
3. Push the development branch to `origin` and open a pull request targeting `main`. Share the URL. For incomplete or blocked work with changes that are safe to publish, open a draft and list the outstanding issues.
4. Address requested revisions with additional commits on the same branch. Andrew personally reviews and merges each PR.

Use a concise, descriptive PR title. In the [PR template](.github/pull_request_template.md), describe the changes, validation performed and its results, production impact, and rollback where applicable. Give the reviewer enough detail to verify the change independently. Check a box only when the PR supplies evidence for it.

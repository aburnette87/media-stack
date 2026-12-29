# Contributing

Read the [working instructions](AGENTS.md), [Git workflow](docs/git-workflow.md), and [operating permissions](docs/permissions.md). Check the instructions in the affected application directory before making changes.

1. Fetch `origin` and start one branch per independent change from the latest `origin/main`, in a dedicated worktree where practical.
2. Run the appropriate [local validation](docs/continuous-integration.md#local-validation) before pushing. Review the staged diff for scope and sensitive material, then commit using Conventional Commits.
3. Push the development branch to `origin` and open a pull request targeting `main`. Share the URL. For incomplete or blocked work with changes that are safe to publish, open a draft and list the outstanding issues.
4. Monitor GitHub Actions after opening or updating the PR. Investigate failures and push fixes on the same branch. Verify the resulting checks and never bypass required checks.
5. Address requested revisions with additional commits on the same branch. Andrew personally reviews and merges each PR.

Use a concise, descriptive PR title. In the [PR template](.github/pull_request_template.md), describe the changes, validation performed and its results, production impact, and rollback where applicable. Give the reviewer enough detail to verify the change independently. Check a box only when the PR supplies evidence for it.

For Tdarr custom functions, edit the flow JSON and regenerate the [JavaScript review files](tdarr/flows/javascript/README.md) after every addition, edit, rename, or removal, including changes introduced by a flow import. Commit the flow JSON and generated changes together when practical and always include both in the same PR. Run `npm run tdarr:js:check` before committing and pushing. Link the affected JavaScript files in the PR description and require a passing synchronization check before merge.

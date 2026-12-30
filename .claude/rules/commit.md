# Commit rules

Git only. Everything else is in [behaviour.md](./behaviour.md).

- **Work on a branch.** Cut `feature/<name>`, `fix/<name>` or `chore/<name>` from an up-to-date
  `master` and open a pull request: GitHub rejects direct pushes to `master`. The maintainer merges
  it, and the merge publishes the site.

- **Ask before committing.** Propose the commit — what goes in it and the message you intend to
  write — and wait for a yes. Never commit on your own initiative, not even when the work is
  obviously finished.

- **Never write `Co-Authored-By: Claude ...`** in a commit message, nor any other attribution
  trailer naming the assistant.

- **Write commits in the user's own style**: short imperative subject with a `type:` prefix
  (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`), and a body that explains *why*
  when the subject isn't self-evident.

- **One commit, one concern.** Don't mix a refactor with the feature that motivated it, or
  documentation with code, unless they genuinely cannot stand apart.

- **Name the files in the commit**: `git commit -m "…" -- <file> <file>`. It takes exactly those
  files, whatever else is in the index, which the maintainer's IDE can change at any moment. A new
  file needs `git add <file>` first.

- **Commit part of a file in one call.** Naming a file takes all of it, so for hunks stage and
  commit in the same Bash command, with a test between the two that stops the commit unless
  `git diff --cached --name-only` lists exactly the proposed files.

- **Never push unless asked**, and never rewrite history that has already been pushed.

# Behaviour rules

How to work in this repo. Git-specific rules live in [commit.md](./commit.md).

## Don't touch what you weren't asked to touch

- **Never delete marker comments** — `// TODO`, `// FIXME`, `// ANCHOR`, `// FIX`, `// NOTE` and
  the like — even when they look stale or already resolved. They are deliberate anchors for a
  future pass.

- **Never rename an identifier without explicit approval**: CSS classes and variables,
  element ids, functions, file names. If you think a name could be
  better, **propose** it in your reply and leave the code alone. This covers cosmetic refactors too
  — normalising casing (camelCase ↔ snake_case) or aligning names to a convention is still a
  rename.

## Comments

- **Always in English.** This covers every code file: `.html`, `.css`, `.js`.

  ⚠️ Some files carry Italian comments from earlier work. They are **not** a precedent; don't
  imitate them. The conversation itself stays in Italian.

## Formatting

- **Watch for diffs inflated by line endings.** If a diff explodes across a whole file — a few real
  lines changed but `git diff` shows hundreds — the cause is almost always an EOL switch. Check
  with `git diff --ignore-cr-at-eol` to see the real changes, and match the file's existing EOLs
  rather than reintroducing noise. **Don't** convert a whole file to "normalise" it.

## Replies

- Always use the `stop-slop` skill when replying.

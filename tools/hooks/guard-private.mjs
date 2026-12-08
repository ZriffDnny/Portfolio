// Claude Code PreToolUse hook (Bash, PowerShell, Edit, Write, MultiEdit):
// keeps the private research notes and the photo originals out of this public
// repository. It denies
//   - any forced `git add` / `git stage` (-f, --force), which is the only way
//     an ignored file gets staged;
//   - a shell command that rewrites, moves or deletes .gitignore (edit it with
//     the Edit tool instead, so the check below can see the result);
//   - an Edit or Write that would leave .gitignore without one of the lines
//     in PROTECTED.
// Anything else passes untouched. The owner can still run a command himself
// with the `!` prefix if he really means it.
import { existsSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const PROTECTED = [
  "docs/private/",
  "docs/MATRICULATION.md",
  "docs/DEGREE.md",
  "docs/BOOTCAMP.md",
  "src/Assets/me.png",
  "src/Assets/formalsmile.jpeg",
  "src/Assets/formal_pic.jpeg",
  "src/Assets/Baglock.jpg",
  "src/Assets/prototype.jpg",
];

let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const input = JSON.parse(raw || "{}");
const tool = input.tool_name;
const args = input.tool_input ?? {};
const root = resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    }),
  );
  process.exit(0);
}

// A token walk rather than one regex, so no command can make it backtrack:
// find `git`, skip its global options (-C and -c take a value), and if the
// subcommand is add or stage, look for -f, a short flag cluster with f, or
// --force (git accepts abbreviations such as --forc) before a bare `--`.
const isGit = (token) => {
  const name = token.replace(/["']/g, "").split(/[\\/]/).pop().toLowerCase();
  return name === "git" || name === "git.exe";
};
const SHORT_FORCE = /^-[A-Za-z]*f[A-Za-z]*$/;
const LONG_FORCE = /^--f[a-z]*$/;

function isForcedAdd(tokens) {
  for (let i = 0; i < tokens.length; i += 1) {
    if (!isGit(tokens[i])) continue;
    let j = i + 1;
    while (j < tokens.length && tokens[j].startsWith("-")) j += tokens[j] === "-C" || tokens[j] === "-c" ? 2 : 1;
    if (tokens[j] !== "add" && tokens[j] !== "stage") continue;
    for (let k = j + 1; k < tokens.length && tokens[k] !== "--"; k += 1) {
      if (SHORT_FORCE.test(tokens[k]) || LONG_FORCE.test(tokens[k])) return true;
    }
  }
  return false;
}

if (tool === "Bash" || tool === "PowerShell") {
  const command = String(args.command ?? "");
  // One simple command at a time: split on ; & | and newlines.
  for (const segment of command.split(/[;&|\n]+/)) {
    if (isForcedAdd(segment.trim().split(/\s+/))) {
      deny(
        "Forced git add is blocked in this repository: it is the only way an ignored file gets staged, " +
          "and .gitignore keeps the private notes (docs/private/) and the photo originals out of this " +
          "public repo. Stage files by name without -f, or ask the owner to run it himself.",
      );
    }
    if (/\.gitignore\b/.test(segment)) {
      const writes =
        /\b(?:sed|perl)\b[^\n]*\s-i/.test(segment) ||
        /(?<!>)>(?!>)\s*["']?[^\s"']*\.gitignore/.test(segment) ||
        /\b(?:tee|rm|mv|cp|truncate|Set-Content|Out-File|Clear-Content|Remove-Item|Move-Item|Copy-Item|New-Item)\b/i.test(
          segment,
        ) ||
        /\bgit\s+(?:rm|mv)\b/.test(segment);
      if (writes) {
        deny(
          "Change .gitignore with the Edit tool, not a shell command, so the private-file guard can " +
            "check that the lines keeping docs/private/ and the photo originals ignored are still there.",
        );
      }
    }
  }
  process.exit(0);
}

const filePath = args.file_path;
if (!filePath || relative(root, resolve(filePath)).split("\\").join("/") !== ".gitignore") process.exit(0);

// .gitignore is checked out with CRLF on Windows; compare with LF throughout.
const lf = (text) => String(text ?? "").replace(/\r\n/g, "\n");
let next = existsSync(filePath) ? lf(readFileSync(filePath, "utf8")) : "";
if (tool === "Write") {
  next = lf(args.content);
} else {
  const edits = tool === "MultiEdit" ? (args.edits ?? []) : [args];
  for (const edit of edits) {
    const from = lf(edit.old_string);
    const to = lf(edit.new_string);
    const all = edit.replace_all;
    if (!from || !next.includes(from)) continue;
    next = all ? next.split(from).join(to) : next.replace(from, () => to);
  }
}

const lines = new Set(next.split(/\r?\n/).map((line) => line.trim()));
const missing = PROTECTED.filter((path) => !lines.has(path));
if (missing.length > 0) {
  deny(
    `This change would stop .gitignore from ignoring: ${missing.join(", ")}. Those paths hold the ` +
      "private research notes and photo originals and must never reach this public repository. Keep " +
      "each of those lines exactly as written.",
  );
}
process.exit(0);

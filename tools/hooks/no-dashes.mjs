// Claude Code PostToolUse hook (Edit, Write, MultiEdit): checks the file that
// was just written for em and en dashes and hands any hits straight back to
// Claude, so the rule is met while it is still working on the file instead of
// at the next `npm test`. Same scope and pattern as the dash rule in
// src/contract.test.js: text files only, nothing git ignores, no dot
// directories but .github and the committed parts of .claude (settings.json,
// skills/, agents/). The characters are built from char codes so this
// file does not match itself.
import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const dash = String.fromCharCode(0x2013) + String.fromCharCode(0x2014);
const DASHES = new RegExp(`[${dash}]|&[mn]dash;|&#(?:8211|8212|x201[34]);|\\\\u201[34]`, "i");
const TEXT_FILE = /\.(?:jsx?|[cm]js|css|json|md|html|ya?ml|xml|txt|svg)$/i;
const SKIP = [
  "node_modules/",
  "dist/",
  "build/",
  "coverage/",
  "docs/private/",
  "docs/MATRICULATION.md",
  "docs/DEGREE.md",
  "docs/BOOTCAMP.md",
  "tools/qa/output/",
  "package-lock.json",
];

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

const input = JSON.parse(raw || "{}");
const filePath = input.tool_input?.file_path ?? input.tool_response?.filePath;
if (!filePath) process.exit(0);

const root = resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
const rel = relative(root, resolve(filePath)).split("\\").join("/");
const outside = rel.startsWith("../") || rel === ".." || /^[a-z]:/i.test(rel);
const CLAUDE_KEEP = /^\.claude\/(?:settings\.json|skills|agents)(?:\/|$)/;
const skipped =
  SKIP.some((path) => rel === path || rel.startsWith(path)) ||
  rel.split("/").some((part) => part.startsWith(".") && part !== ".github" && part !== ".claude") ||
  (rel.startsWith(".claude/") && !CLAUDE_KEEP.test(rel));
if (outside || skipped || !TEXT_FILE.test(rel)) process.exit(0);

let text;
try {
  text = readFileSync(filePath, "utf8");
} catch {
  process.exit(0);
}

const hits = [];
text.split("\n").forEach((line, index) => {
  if (DASHES.test(line)) hits.push(`${rel}:${index + 1}: ${line.trim().slice(0, 120)}`);
});
if (hits.length === 0) process.exit(0);

const reason =
  `${rel} now has ${hits.length} line(s) with an em or en dash (or its entity or \\u escape). ` +
  "The owner treats them as a tell and src/contract.test.js fails on them. Rewrite each with a " +
  "comma, colon, full stop, parentheses or \"to\" for ranges:\n" +
  hits.slice(0, 20).join("\n") +
  (hits.length > 20 ? `\n...and ${hits.length - 20} more` : "");

process.stdout.write(JSON.stringify({ decision: "block", reason }));

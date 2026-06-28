#!/usr/bin/env node
import { searchStatuses, compareStatuses, formatStatuses } from '../src/index.js';

function help() {
  return `http-status-cheatsheet\n\nSearch and explain HTTP status codes from the terminal.\n\nUsage:\n  http-status <query> [options]\n  http-status-cheatsheet <query> [options]\n\nOptions:\n  --format <text|json|markdown> Output format (default: text)\n  --compare <codes>             Compare comma-separated codes, e.g. 401,403,404\n  -h, --help                    Show help\n\nExamples:\n  http-status 404\n  http-status validation\n  http-status redirect --format markdown\n  http-status --compare 400,422,409\n`;
}
const args = process.argv.slice(2);
if (args.includes('-h') || args.includes('--help')) { process.stdout.write(help()); process.exit(0); }
let format = 'text';
let compare = null;
const query = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--format') format = args[++i] || format;
  else if (a === '--compare') compare = args[++i];
  else query.push(a);
}
if (!['text', 'json', 'markdown'].includes(format)) { console.error('Invalid --format'); process.exit(2); }
const statuses = compare ? compareStatuses(compare.split(',').map(s => s.trim())) : searchStatuses(query.join(' '));
process.stdout.write(formatStatuses(statuses, format));

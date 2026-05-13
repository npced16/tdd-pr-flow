#!/usr/bin/env node
const path = require('path');
const lib = require(path.join(__dirname, '..', 'scripts', 'lib'));

const HELP = `tdd-pr-flow <command>

Commands:
  install       Copy SKILL.md to ~/.claude/skills/tdd-pr-flow/ (overwrite if exists)
  uninstall     Remove ~/.claude/skills/tdd-pr-flow/
  status        Show whether the skill is installed and where
  where         Print the install path
  help          Show this help

Examples:
  npx github:<user>/tdd-pr-flow install
  tdd-pr-flow status
`;

function main() {
  const cmd = process.argv[2] || 'help';

  switch (cmd) {
    case 'install': {
      const dst = lib.install();
      console.log(`installed -> ${dst}`);
      console.log('restart Claude Code if it is running to pick up the new skill.');
      break;
    }
    case 'uninstall': {
      const removed = lib.uninstall();
      console.log(removed ? `removed ${lib.getSkillDir()}` : 'not installed, nothing to remove');
      break;
    }
    case 'status': {
      const s = lib.status();
      console.log(`installed: ${s.installed}`);
      console.log(`path:      ${s.path}`);
      process.exit(s.installed ? 0 : 1);
      break;
    }
    case 'where': {
      console.log(lib.getInstalledSkillPath());
      break;
    }
    case 'help':
    case '--help':
    case '-h':
      console.log(HELP);
      break;
    default:
      console.error(`unknown command: ${cmd}\n`);
      console.error(HELP);
      process.exit(2);
  }
}

try {
  main();
} catch (err) {
  console.error(`error: ${err.message}`);
  process.exit(1);
}

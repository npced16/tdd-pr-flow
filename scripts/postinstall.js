#!/usr/bin/env node
const { install, SKILL_NAME } = require('./lib');

try {
  const dst = install();
  console.log(`[${SKILL_NAME}] installed -> ${dst}`);
  console.log(`[${SKILL_NAME}] restart Claude Code if it is running to pick up the new skill.`);
} catch (err) {
  console.warn(`[${SKILL_NAME}] postinstall skipped: ${err.message}`);
  process.exit(0);
}

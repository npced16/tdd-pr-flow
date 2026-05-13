const fs = require('fs');
const os = require('os');
const path = require('path');

const SKILL_NAME = 'tdd-pr-flow';

function getSkillDir() {
  return path.join(os.homedir(), '.claude', 'skills', SKILL_NAME);
}

function getSourceSkillPath() {
  return path.join(__dirname, '..', 'SKILL.md');
}

function getInstalledSkillPath() {
  return path.join(getSkillDir(), 'SKILL.md');
}

function install() {
  const src = getSourceSkillPath();
  const dstDir = getSkillDir();
  const dst = getInstalledSkillPath();

  if (!fs.existsSync(src)) {
    throw new Error(`Source SKILL.md not found at ${src}`);
  }

  fs.mkdirSync(dstDir, { recursive: true });
  fs.copyFileSync(src, dst);
  return dst;
}

function uninstall() {
  const dir = getSkillDir();
  if (!fs.existsSync(dir)) return false;
  fs.rmSync(dir, { recursive: true, force: true });
  return true;
}

function status() {
  const dst = getInstalledSkillPath();
  const installed = fs.existsSync(dst);
  return {
    installed,
    path: dst,
  };
}

module.exports = {
  SKILL_NAME,
  install,
  uninstall,
  status,
  getSkillDir,
  getInstalledSkillPath,
};

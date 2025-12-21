const simpleGit = require("simple-git");
const git = simpleGit();

async function getLatestCommitDiff() {
  return await git.diff(["HEAD~1", "HEAD"]);
}

module.exports = { getLatestCommitDiff };
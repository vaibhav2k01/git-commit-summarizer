const simpleGit = require("simple-git");
const git = simpleGit({ baseDir: process.cwd() });

async function isGitRepo() {
  try {
    return await git.checkIsRepo();
  } catch {
    return false;
  }
}

async function getLastCommitDiff() {
  const log = await git.log({ maxCount: 2 });

  if (log.total < 2) {
    return await git.diff();
  }

  return await git.diff([`${log.latest.hash}~1`, log.latest.hash]);
}

async function getStagedDiff() {
  return await git.diff(["--cached"]);
}

async function getMultipleCommitDiffs(count = 5) {
  const log = await git.log({ maxCount: count + 1 });
  
  // Parallel processing - fetch all diffs concurrently
  const diffPromises = [];
  
  for (let i = 0; i < log.all.length - 1; i++) {
    const curr = log.all[i];
    const prev = log.all[i + 1];
    diffPromises.push(
      git.diff([prev.hash, curr.hash]).then(diff => ({
        commit: curr.hash,
        diff
      }))
    );
  }

  return await Promise.all(diffPromises);
}

async function getSpecificCommitDiff(commitHash) {
  try {
    return await git.diff([`${commitHash}~1`, commitHash]);
  } catch (err) {
    throw new Error("Invalid commit hash or commit not found.");
  }
}

module.exports = {
  isGitRepo,
  getLastCommitDiff,
  getStagedDiff,
  getMultipleCommitDiffs,
  getSpecificCommitDiff,
};
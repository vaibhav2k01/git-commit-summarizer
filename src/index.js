#!/usr/bin/env node

const { Command } = require("commander");
const _chalk = require("chalk");
const chalk = _chalk && _chalk.default ? _chalk.default : _chalk;
const {
  isGitRepo,
  getLastCommitDiff,
  getStagedDiff,
  getMultipleCommitDiffs,
} = require("./git");
const { summarizeDiff } = require("./summarizer");
const { tagCommit } = require("./tagger");

const program = new Command();

program
  .name("git-summarize")
  .description("AI-powered Git commit summarizer")
  .option("--staged", "Summarize staged changes")
  .option("--all", "Summarize last 5 commits")
  .option("--json", "Output in JSON format")
  .parse(process.argv);

(async () => {
  try {
    if (!(await isGitRepo())) {
      console.log(chalk.red("❌ Not a Git repository."));
      process.exit(1);
    }

    const options = program.opts();
    let results = [];

    if (options.all) {
      const commits = await getMultipleCommitDiffs(5);
      results = commits.map(c => ({
        commit: c.commit,
        summary: summarizeDiff(c.diff),
        tag: tagCommit(c.diff),
      }));
    } else {
      const diff = options.staged
        ? await getStagedDiff()
        : await getLastCommitDiff();

      if (!diff || diff.trim().length === 0) {
        console.log(chalk.yellow("⚠️ No changes to summarize."));
        process.exit(0);
      }

      results.push({
        summary: summarizeDiff(diff),
        tag: tagCommit(diff),
      });
    }

    if (options.json) {
      console.log(JSON.stringify(results, null, 2));
    } else {
      results.forEach(r => {
        if (r.commit) console.log(chalk.gray(`Commit: ${r.commit}`));
        console.log(chalk.green("📌 Summary:"), r.summary);
        console.log(chalk.blue("🏷️ Tag:"), r.tag);
        console.log("—".repeat(30));
      });
    }

  } catch (err) {
    console.log(chalk.red("❌ Error:"), err.message);
  }
})();
#!/usr/bin/env node

const { Command } = require("commander");
const _chalk = require("chalk");
const chalk = _chalk && _chalk.default ? _chalk.default : _chalk;
const {
  isGitRepo,
  getLastCommitDiff,
  getStagedDiff,
  getMultipleCommitDiffs,
  getSpecificCommitDiff,
} = require("./git");
const { summarizeDiff } = require("./summarizer");
const { tagCommit } = require("./tagger");
const { aiSummarize } = require("./aiSummarizer");

const program = new Command();

program
  .name("git-summarize")
  .description("AI-powered Git commit summarizer")
  .option("--staged", "Summarize staged changes")
  .option("--all", "Summarize last 5 commits")
  .option("--json", "Output in JSON format")
  .option("-c, --commit <hash>", "Summarize a specific commit by hash")
  .option("--ai", "Use AI-based summarization")
  .parse(process.argv);

(async () => {
  try {
    if (!(await isGitRepo())) {
      console.log(chalk.red("❌ Not a Git repository."));
      process.exit(1);
    }

    const options = program.opts();
    let results = [];

    if (options.commit) {
      const diff = await getSpecificCommitDiff(options.commit);

      if (!diff || diff.trim().length === 0) {
        console.log(chalk.yellow("⚠️ No changes found for this commit."));
        process.exit(0);
      }

      let summary;
      if (options.ai) {
        summary = aiSummarize(diff);
        if (!summary) {
          console.log(chalk.yellow("⚠️ AI summarization failed, using fallback..."));
          summary = summarizeDiff(diff);
        }
      } else {
        summary = summarizeDiff(diff);
      }

      results.push({
        commit: options.commit,
        summary: summary,
        tag: tagCommit(diff),
      });
    } else if (options.all) {
      const commits = await getMultipleCommitDiffs(5);
      results = commits.map((c) => {
        let summary;
        if (options.ai) {
          summary = aiSummarize(c.diff);
          if (!summary) {
            console.log(chalk.yellow(`⚠️ AI summarization failed for ${c.commit}, using fallback...`));
            summary = summarizeDiff(c.diff);
          }
        } else {
          summary = summarizeDiff(c.diff);
        }

        return {
          commit: c.commit,
          summary: summary,
          tag: tagCommit(c.diff),
        };
      });
    } else {
      const diff = options.staged
        ? await getStagedDiff()
        : await getLastCommitDiff();

      if (!diff || diff.trim().length === 0) {
        console.log(chalk.yellow("⚠️ No changes to summarize."));
        process.exit(0);
      }

      let summary;
      if (options.ai) {
        summary = aiSummarize(diff);
        if (!summary) {
          console.log(chalk.yellow("⚠️ AI summarization failed, using fallback..."));
          summary = summarizeDiff(diff);
        }
      } else {
        summary = summarizeDiff(diff);
      }

      results.push({
        summary: summary,
        tag: tagCommit(diff),
      });
    }

    if (options.json) {
      console.log(JSON.stringify(results, null, 2));
    } else {
      results.forEach((r) => {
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

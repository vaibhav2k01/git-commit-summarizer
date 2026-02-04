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
const { aiSummarize, aiTag } = require("./aiSummarizer");
const { calculateStats } = require("./stats");
const { formatAsTable, formatSingleResult } = require("./formatter");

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

      let summary, tag;
      if (options.ai) {
        summary = aiSummarize(diff);
        if (!summary) {
          console.log(chalk.yellow("⚠️ AI summarization failed, using fallback..."));
          summary = summarizeDiff(diff);
        }
        
        tag = aiTag(diff);
        if (!tag) {
          console.log(chalk.yellow("⚠️ AI tagging failed, using fallback..."));
          tag = tagCommit(diff);
        }
      } else {
        summary = summarizeDiff(diff);
        tag = tagCommit(diff);
      }

      const stats = calculateStats(diff);

      results.push({
        commit: options.commit,
        summary: summary,
        tag: tag,
        stats: stats,
      });
    } else if (options.all) {
      const commits = await getMultipleCommitDiffs(5);
      
      // Process in parallel for better performance
      results = await Promise.all(
        commits.map(async (c) => {
          let summary, tag;
          if (options.ai) {
            summary = aiSummarize(c.diff);
            if (!summary) {
              console.log(chalk.yellow(`⚠️ AI summarization failed for ${c.commit.substring(0, 7)}, using fallback...`));
              summary = summarizeDiff(c.diff);
            }
            
            tag = aiTag(c.diff);
            if (!tag) {
              console.log(chalk.yellow(`⚠️ AI tagging failed for ${c.commit.substring(0, 7)}, using fallback...`));
              tag = tagCommit(c.diff);
            }
          } else {
            summary = summarizeDiff(c.diff);
            tag = tagCommit(c.diff);
          }

          const stats = calculateStats(c.diff);

          return {
            commit: c.commit,
            summary: summary,
            tag: tag,
            stats: stats,
          };
        })
      );
    } else {
      const diff = options.staged
        ? await getStagedDiff()
        : await getLastCommitDiff();

      if (!diff || diff.trim().length === 0) {
        console.log(chalk.yellow("⚠️ No changes to summarize."));
        process.exit(0);
      }

      let summary, tag;
      if (options.ai) {
        summary = aiSummarize(diff);
        if (!summary) {
          console.log(chalk.yellow("⚠️ AI summarization failed, using fallback..."));
          summary = summarizeDiff(diff);
        }
        
        tag = aiTag(diff);
        if (!tag) {
          console.log(chalk.yellow("⚠️ AI tagging failed, using fallback..."));
          tag = tagCommit(diff);
        }
      } else {
        summary = summarizeDiff(diff);
        tag = tagCommit(diff);
      }

      const stats = calculateStats(diff);

      results.push({
        summary: summary,
        tag: tag,
        stats: stats,
      });
    }

    if (options.json) {
      console.log(JSON.stringify(results, null, 2));
    } else if (options.all) {
      // Use table format for multiple commits
      console.log(chalk.bold("\n📊 Commit Summary Table\n"));
      formatAsTable(results, chalk);
    } else {
      // Use detailed format for single commit
      results.forEach((r) => {
        formatSingleResult(r, chalk, true);
      });
    }
  } catch (err) {
    console.log(chalk.red("❌ Error:"), err.message);
  }
})();

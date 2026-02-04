function wrapText(text, width) {
  if (text.length <= width) return [text];
  
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';
  
  words.forEach(word => {
    const testLine = currentLine ? currentLine + ' ' + word : word;
    if (testLine.length <= width) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      // If a single word is longer than width, truncate it
      if (word.length > width) {
        currentLine = word.substring(0, width - 3) + '...';
      } else {
        currentLine = word;
      }
    }
  });
  
  if (currentLine) lines.push(currentLine);
  return lines;
}

function formatAsTable(results, chalk) {
  // Calculate column widths
  const commitWidth = 8;
  const tagWidth = 10;
  const summaryWidth = 60;
  const statsWidth = 20;

  // Header
  console.log(
    chalk.bold(
      "│ " +
        "Commit".padEnd(commitWidth) +
        " │ " +
        "Tag".padEnd(tagWidth) +
        " │ " +
        "Summary".padEnd(summaryWidth) +
        " │ " +
        "Stats".padEnd(statsWidth) +
        " │"
    )
  );
  console.log(
    "├" +
      "─".repeat(commitWidth + 2) +
      "┼" +
      "─".repeat(tagWidth + 2) +
      "┼" +
      "─".repeat(summaryWidth + 2) +
      "┼" +
      "─".repeat(statsWidth + 2) +
      "┤"
  );

  // Rows
  results.forEach((r, index) => {
    const commit = r.commit ? r.commit.substring(0, 7) : "current";
    const tag = r.tag || "N/A";
    const summaryLines = wrapText(r.summary, summaryWidth);
    
    // Calculate stats with color, and get the plain version for length calculation
    const statsPlain = r.stats 
      ? `${r.stats.filesChanged}f +${r.stats.additions} -${r.stats.deletions}`
      : "N/A";
    const statsColored = r.stats 
      ? `${r.stats.filesChanged}f ${chalk.green("+" + r.stats.additions)} ${chalk.red("-" + r.stats.deletions)}`
      : "N/A";
    
    // Get colored versions with proper padding
    const commitColored = chalk.gray(commit);
    const tagColored = getTagColor(tag, chalk);
    
    // Calculate ANSI code lengths
    const commitAnsiLength = commitColored.length - commit.length;
    const tagAnsiLength = tagColored.length - tag.length;
    const statsAnsiLength = statsColored.length - statsPlain.length;

    // Print first line with all columns
    console.log(
      "│ " +
        commitColored + " ".repeat(commitWidth - commit.length) +
        " │ " +
        tagColored + " ".repeat(tagWidth - tag.length) +
        " │ " +
        summaryLines[0].padEnd(summaryWidth) +
        " │ " +
        statsColored + " ".repeat(statsWidth - statsPlain.length) +
        " │"
    );
    
    // Print additional wrapped lines if any
    for (let i = 1; i < summaryLines.length; i++) {
      console.log(
        "│ " +
          " ".repeat(commitWidth) +
          " │ " +
          " ".repeat(tagWidth) +
          " │ " +
          summaryLines[i].padEnd(summaryWidth) +
          " │ " +
          " ".repeat(statsWidth) +
          " │"
      );
    }
  });

  console.log(
    "└" +
      "─".repeat(commitWidth + 2) +
      "┴" +
      "─".repeat(tagWidth + 2) +
      "┴" +
      "─".repeat(summaryWidth + 2) +
      "┴" +
      "─".repeat(statsWidth + 2) +
      "┘"
  );
}

function getTagColor(tag, chalk) {
  const tagColors = {
    Feature: chalk.cyan(tag),
    Bugfix: chalk.red(tag),
    Docs: chalk.yellow(tag),
    Test: chalk.magenta(tag),
    Refactor: chalk.blue(tag),
  };
  return tagColors[tag] || chalk.white(tag);
}

function formatSingleResult(result, chalk, showStats = false) {
  if (result.commit) {
    console.log(chalk.gray(`📝 Commit: ${result.commit.substring(0, 7)}`));
  }
  
  console.log(chalk.green("📌 Summary:"), result.summary);
  console.log(chalk.blue("🏷️  Tag:"), getTagColor(result.tag, chalk));
  
  if (showStats && result.stats) {
    console.log(
      chalk.cyan("📊 Stats:"),
      `${result.stats.filesChanged} file(s) changed,`,
      chalk.green(`+${result.stats.additions}`),
      chalk.red(`-${result.stats.deletions}`)
    );
    
    if (result.stats.files && result.stats.files.length > 0) {
      console.log(chalk.gray("   Files:"), result.stats.files.slice(0, 3).join(", ") + 
        (result.stats.files.length > 3 ? `... (+${result.stats.files.length - 3} more)` : ""));
    }
  }
  
  console.log("─".repeat(70));
}

module.exports = { formatAsTable, formatSingleResult, getTagColor };

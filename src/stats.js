function calculateStats(diff) {
  if (!diff || diff.trim().length === 0) {
    return { additions: 0, deletions: 0, filesChanged: 0 };
  }

  const lines = diff.split("\n");
  let additions = 0;
  let deletions = 0;
  const files = new Set();

  lines.forEach((line) => {
    if (line.startsWith("+") && !line.startsWith("+++")) {
      additions++;
    } else if (line.startsWith("-") && !line.startsWith("---")) {
      deletions++;
    } else if (line.startsWith("diff --git")) {
      const match = line.match(/b\/(.+)$/);
      if (match) files.add(match[1]);
    }
  });

  return {
    additions,
    deletions,
    filesChanged: files.size,
    files: Array.from(files),
  };
}

function formatStats(stats, chalk) {
  const { additions, deletions, filesChanged } = stats;
  return `${chalk.gray(filesChanged + " file" + (filesChanged !== 1 ? "s" : ""))} ${chalk.green("+" + additions)} ${chalk.red("-" + deletions)}`;
}

module.exports = { calculateStats, formatStats };

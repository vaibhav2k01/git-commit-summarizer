function isDocumentationOnly(files) {
  return files.every(
    (file) =>
      file.toLowerCase().endsWith(".md") ||
      file.toLowerCase().includes("readme") ||
      file.toLowerCase().includes("docs")
  );
}

function extractFiles(diff) {
  const fileRegex = /diff --git a\/(.+?) b\/(.+)/g;
  const files = new Set();
  let match;

  while ((match = fileRegex.exec(diff)) !== null) {
    files.add(match[2]);
  }

  return Array.from(files);
}

function detectChangeType(diff) {
  const additions = (diff.match(/^\+/gm) || []).length;
  const deletions = (diff.match(/^\-/gm) || []).length;

  if (additions > 0 && deletions > 0) return "modified";
  if (additions > 0) return "added";
  if (deletions > 0) return "removed";
  return "updated";
}

function detectIntent(diff) {
  const intentMap = {
    // authentication: ["auth", "login", "token", "jwt", "session"],
    bugfix: ["fix", "bug", "error", "issue"],
    testing: ["test", "spec", "jest"],
    documentation: ["readme", "docs"],
    refactor: ["refactor", "cleanup", "optimize"],
    configuration: ["config", "env", "yaml", "json"],
  };

  for (const [intent, keywords] of Object.entries(intentMap)) {
    if (keywords.some((k) => diff.toLowerCase().includes(k))) {
      return intent;
    }
  }

  return "general";
}

function summarizeDiff(diff) {
  if (!diff || diff.trim().length === 0) {
    return "No meaningful changes detected";
  }

  const files = extractFiles(diff);
  const changeType = detectChangeType(diff);
  const fileCount = files.length;

  if (isDocumentationOnly(files)) {
    if (fileCount === 1) {
      return `Updated project documentation in ${files[0]} (${changeType}).`;
    }
    return `Updated project documentation across ${fileCount} files (${changeType}).`;
  }

  const intent = detectIntent(diff);

  const fileCount = files.length;
  const mainFile = files[0];

  let summary = "";

  switch (intent) {
    case "authentication":
      summary = "Updated authentication-related logic";
      break;
    case "bugfix":
      summary = "Fixed issues and improved error handling";
      break;
    case "testing":
      summary = "Updated or added test cases";
      break;
    case "documentation":
      summary = "Updated project documentation";
      break;
    case "refactor":
      summary = "Refactored code for better maintainability";
      break;
    case "configuration":
      summary = "Updated configuration files";
      break;
    default:
      summary = "Made general code improvements";
  }

  if (fileCount === 1) {
    summary += ` in ${mainFile}`;
  } else if (fileCount > 1) {
    summary += ` across ${fileCount} files`;
  }

  summary += ` (${changeType}).`;

  return summary;
}

module.exports = { summarizeDiff };
